import {
  Component,
  ElementRef,
  forwardRef,
  input,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  contentChild,
  signal,
  computed,
  OnDestroy,
  AfterContentInit,
  inject,
  PLATFORM_ID,
  model,
  output,
  Renderer2,
  untracked,
  effect,
  afterNextRender,
  Injector,
  viewChild,
} from "@angular/core";
import {
  CdkConnectedOverlay,
  OverlayContainer,
  OverlayModule,
} from "@angular/cdk/overlay";
import { DOCUMENT, isPlatformBrowser } from "@angular/common";
import { DropdownTriggerDirective } from "./dropdown-trigger/dropdown-trigger.directive";
import { DropdownContentComponent } from "./dropdown-content/dropdown-content.component";
import { DROPDOWN_API } from "./dropdown.tokens";
import { DropdownOverlayContainer } from "./dropdown-overlay-container";
import { getFocusableElements } from "../../../utils/elements.util";
import {
  HorizontalPushHandler,
  OverlayPosition,
  toConnectedPositions,
} from "../overlay-position.util";

export type DropdownPosition = OverlayPosition;

let dropdownIdCounter = 0;

/**
 * Width of the dropdown panel: `auto` sizes to content (never narrower than the
 * trigger), `trigger` matches the trigger, a number is px, a string any CSS width.
 */
export type DropdownWidth = "auto" | "trigger" | number | string;

/** Which item a user open focuses first. */
export type DropdownInitialFocus = "selected" | "first" | "last";

/** Numbers and numeric strings (e.g. `"240"`) are px; other strings are CSS lengths. */
const toCssLength = (value: number | string): string => {
  const length = typeof value === "number" ? String(value) : value.trim();
  return /^\d+(\.\d+)?$/.test(length) ? `${length}px` : length;
};

/** Used when the gutter token can't be read (no styles, e.g. in tests). */
const DEFAULT_GUTTER = 4;

/** Converts a computed `px` or `rem` length to px; `null` for anything else. */
const lengthToPx = (value: string, doc: Document): number | null => {
  const length = value.trim();
  const n = parseFloat(length);
  if (Number.isNaN(n)) return null;
  if (n === 0 || length.endsWith("px")) return n;
  if (length.endsWith("rem")) {
    const root = doc.defaultView?.getComputedStyle(doc.documentElement);
    return n * (parseFloat(root?.fontSize ?? "") || 16);
  }
  return null;
};

@Component({
  standalone: true,
  selector: "tedi-dropdown",
  imports: [OverlayModule],
  templateUrl: "./dropdown.component.html",
  styleUrl: "./dropdown.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: "tedi-dropdown",
  },
  providers: [
    {
      provide: DROPDOWN_API,
      useExisting: forwardRef(() => DropdownComponent),
    },
    DropdownOverlayContainer,
    {
      provide: OverlayContainer,
      useExisting: DropdownOverlayContainer,
    },
  ],
})
export class DropdownComponent implements AfterContentInit, OnDestroy {
  /** Current value of dropdown (used with listbox) */
  readonly value = model<string>();

  /**
   * Controlled open state. While set, the dropdown doesn't open or close itself:
   * user actions only emit `openChange`. A panel opened through `open` doesn't
   * take focus. Leave unset for the built-in trigger behavior.
   */
  readonly open = input<boolean | undefined>(undefined);

  /** Emits when a user action opens or closes the dropdown, also while `open` is set. */
  readonly openChange = output<boolean>();

  /**
   * Opens the panel on first render without taking focus; after that the
   * dropdown opens and closes as usual. Ignored while `open` is set.
   * @default false
   */
  readonly defaultOpen = input(false);

  /**
   * The position of the dropdown relative to the trigger element.
   * @default bottom-start
   */
  readonly position = input<DropdownPosition>("bottom-start");

  /**
   * Moves the panel to the opposite side, or to another alignment, when it would
   * overflow the screen. Turn off to keep the panel exactly at `position`.
   * @default true
   */
  readonly preventOverflow = input(true);

  /**
   * Gap in px between the trigger and the dropdown panel.
   * @default --dropdown-gutter (4px)
   */
  readonly offset = input<number>();

  /**
   * Does the dropdown hide when the page scrolls?
   * @default false
   */
  readonly hideOnScroll = input(false);

  /**
   * Width of the dropdown panel. `auto` sizes to content, never narrower than
   * the trigger; `trigger` matches the trigger width; a number is px; a string
   * is any CSS width (e.g. `"20rem"`).
   * @default auto
   */
  readonly width = input<DropdownWidth>("auto");

  /**
   * Maximum height of the items, which scroll when taller (a number is px, a
   * string any CSS length, preferably rem); a `tedi-dropdown-header` and
   * `tedi-dropdown-footer` stay in place outside it.
   */
  readonly maxHeight = input<number | string>();

  readonly dropdownTrigger = contentChild.required(DropdownTriggerDirective);
  readonly dropdownContent = contentChild.required(DropdownContentComponent);

  private readonly activeIndex = signal<number | null>(null);
  readonly containerId = signal(`tedi-dropdown-${dropdownIdCounter++}`);
  readonly isOpen = signal(false);
  readonly triggerWidth = signal<number | null>(null);
  private readonly gutter = signal(DEFAULT_GUTTER);

  readonly overlayOrigin = computed(() => this.dropdownTrigger().overlayOrigin);

  readonly overlayPositions = computed(() => {
    const offset = this.offset() ?? this.gutter();
    const positions = toConnectedPositions(
      this.position(),
      this.preventOverflow(),
    );
    const fixed =
      !this.preventOverflow() && !this.position().startsWith("auto");
    return (fixed ? positions.slice(0, 1) : positions).map((pos) => ({
      ...pos,
      offsetX: pos.offsetX ? Math.sign(pos.offsetX) * offset : pos.offsetX,
      offsetY: pos.offsetY ? Math.sign(pos.offsetY) * offset : pos.offsetY,
    }));
  });

  readonly triggerWidthVar = computed(() => {
    const w = this.triggerWidth();
    return w ? `${w}px` : null;
  });

  /** Panel maximum height, or `null` when unrestricted. */
  readonly panelMaxHeight = computed(() => {
    const maxHeight = this.maxHeight();
    if (maxHeight == null || maxHeight === "") return null;
    return toCssLength(maxHeight);
  });

  /** Explicit panel width, or `null` when sized by content. */
  readonly panelWidth = computed(() => {
    const width = this.width();
    if (width == null || width === "auto" || width === "") return null;
    if (width === "trigger") return this.triggerWidthVar();
    return toCssLength(width);
  });

  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly overlayContainer = inject(DropdownOverlayContainer);
  private scrollListener?: () => void;
  private skipNextGestureOutsideClick = false;
  /** Focus requested by a user open while `open` is set, applied once the consumer opens it. */
  private pendingFocus: DropdownInitialFocus | null = null;
  private repositionOnAttach = false;
  /** Set by each close request; lets `moveFocusOut` skip a second one. */
  private closeRequested = false;

  private readonly connectedOverlay = viewChild(CdkConnectedOverlay);

  /** Keeps the panel inside the visible width, which CDK measures including the scrollbar. */
  private readonly horizontalPush = new HorizontalPushHandler(
    () => this.connectedOverlay()?.overlayRef?.overlayElement,
  );

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      document.addEventListener("focusin", this.handleFocusOut, true);
    }

    effect(() => {
      const open = this.open();
      if (open === undefined) return;
      untracked(() => {
        if (open && !this.isOpen()) {
          const focus = this.pendingFocus;
          this.pendingFocus = null;
          this.openPanel(focus);
        } else if (!open && this.isOpen()) {
          this.closePanel();
        }
      });
    });
  }

  ngAfterContentInit() {
    if (this.defaultOpen() && this.open() === undefined) this.openPanel(null);
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      document.removeEventListener("focusin", this.handleFocusOut, true);
    }
    this.cleanupScrollListener();
    this.horizontalPush.detach();
  }

  showDropdown(initialFocus: DropdownInitialFocus = "selected") {
    if (this.isOpen()) return;

    if (this.open() !== undefined) {
      this.pendingFocus = initialFocus;
    } else {
      this.openPanel(initialFocus);
    }
    this.openChange.emit(true);
  }

  /** Opens the panel; `initialFocus` is `null` when no user action opened it. */
  private openPanel(initialFocus: DropdownInitialFocus | null) {
    // A plain `list` is content, not a widget, so it renders where it sits in
    // the DOM and keeps its place in reading order.
    this.overlayContainer.setInline(!this.dropdownContent().isWidget());

    const width = this.dropdownTrigger()?.host.nativeElement.offsetWidth;
    if (width) {
      this.triggerWidth.set(width);
    }

    if (this.offset() == null) this.gutter.set(this.readGutter());

    this.repositionOnAttach = initialFocus === null;
    this.isOpen.set(true);
    // A user open's own click must not count as an outside click.
    this.skipNextGestureOutsideClick = initialFocus !== null;

    if (this.hideOnScroll()) {
      this.setupScrollListener();
    }

    // A plain `list` has no active item and no roving tabindex: opening it just
    // moves focus to its first link.
    if (!this.dropdownContent().isWidget()) {
      if (initialFocus === null) return;
      setTimeout(() => {
        if (this.isOpen()) this.focusPanelStart();
      });
      return;
    }

    this.setActiveToSelectedOrFirst();
    if (initialFocus === null) return;

    // Deferred so the overlay content is attached before focusing
    setTimeout(() => {
      if (this.dropdownContent().header()?.focus()) return;

      if (initialFocus === "first") {
        this.focusFirstItem();
      } else if (initialFocus === "last") {
        this.focusLastItem();
      } else {
        this.focusActiveItem();
      }
    });
  }

  /** The panel sits outside the host, so its gap is read from the host's token in JS. */
  private readonly readGutter = (): number => {
    const view = this.document.defaultView;
    if (!view) return DEFAULT_GUTTER;
    const value = view
      .getComputedStyle(this.host.nativeElement)
      .getPropertyValue("--_tedi-dropdown-gutter");
    return lengthToPx(value, this.document) ?? DEFAULT_GUTTER;
  };

  onOverlayAttach() {
    if (this.preventOverflow()) this.horizontalPush.attach();
    if (this.repositionOnAttach) {
      this.repositionOnAttach = false;
      afterNextRender(
        () => {
          this.remeasureTrigger();
          this.document.fonts?.ready.then(() => this.remeasureTrigger());
        },
        { injector: this.injector },
      );
    }
  }

  /** Updates the trigger width (for `width="trigger"` and `auto`) and the panel position. */
  private remeasureTrigger() {
    const reposition = () =>
      this.connectedOverlay()?.overlayRef?.updatePosition();
    const width = this.dropdownTrigger().host.nativeElement.offsetWidth;

    if (width && width !== this.triggerWidth()) {
      this.triggerWidth.set(width);
      afterNextRender(reposition, { injector: this.injector });
    } else {
      reposition();
    }
  }

  onPositionChange() {
    if (this.preventOverflow()) this.horizontalPush.apply();
  }

  hideDropdown() {
    if (!this.isOpen()) return;

    this.pendingFocus = null;
    this.closeRequested = true;
    if (this.open() === undefined) this.closePanel();
    this.openChange.emit(false);
  }

  private closePanel() {
    if (this.isOpen()) {
      this.cleanupScrollListener();
      this.horizontalPush.detach();
      this.isOpen.set(false);
      this.skipNextGestureOutsideClick = false;
      this.activeIndex.set(null);
      this.updateTabindexes();
    }
  }

  toggleDropdown() {
    if (this.isOpen()) {
      this.hideDropdown();
    } else {
      this.showDropdown();
    }
  }

  onOutsideClick(event?: MouseEvent) {
    const isGestureEnd = !!event && (event.type !== "click" || event.ctrlKey);
    if (this.skipNextGestureOutsideClick) {
      this.skipNextGestureOutsideClick = false;
      if (isGestureEnd) return;
    }

    this.hideDropdown();
  }

  handleFocusOut = (event: FocusEvent) => {
    if (!this.isOpen()) return;

    const target = event.target as HTMLElement;

    const triggerEl = this.dropdownTrigger().host.nativeElement;
    const contentEl = this.dropdownContent().host.nativeElement;

    const focusedInside =
      triggerEl.contains(target) || contentEl.contains(target);

    if (!focusedInside) {
      this.hideDropdown();
    }
  };

  tabOutOfDropdown(shiftKey: boolean) {
    const fromItem = this.dropdownContent()
      .items()
      .some((item) => item.focusTarget().contains(this.document.activeElement));
    if (!shiftKey && fromItem && this.dropdownContent().footer()?.focus()) {
      return;
    }

    const triggerEl = this.dropdownTrigger().focusableElement;
    const contentEl = this.dropdownContent().host.nativeElement;

    const focusable = getFocusableElements(this.document.body).filter(
      (el) => !contentEl.contains(el),
    );
    const triggerIndex = focusable.indexOf(triggerEl);
    const next = shiftKey
      ? focusable[triggerIndex - 1]
      : focusable[triggerIndex + 1];

    // Move focus first, then close. Closing while the panel still holds focus
    // detaches the focused element, which drops focus to `body` until the next
    // task runs, and a screen reader reads that gap as the whole page/container
    // before it reaches the real target.
    this.moveFocusOut(next ?? triggerEl);
  }

  /**
   * Focuses `target` and only then tears the panel down, so focus is never on a
   * detached element. `handleFocusOut` already closes on the resulting
   * `focusin`; the explicit call covers a target that refuses focus or is the
   * trigger.
   */
  private moveFocusOut(target: HTMLElement) {
    this.closeRequested = false;
    target.focus();
    if (!this.closeRequested) this.hideDropdown();
  }

  focusFirstItem() {
    const items = this.dropdownContent().items();
    const index = items.findIndex((item) => !item.disabled());

    if (index !== -1) {
      this.activeIndex.set(index);
      this.updateTabindexes();
      items[index].focus();
    }
  }

  focusLastItem() {
    const items = this.dropdownContent().items();

    for (let i = items.length - 1; i >= 0; i--) {
      if (!items[i].disabled()) {
        this.activeIndex.set(i);
        this.updateTabindexes();
        items[i].focus();
        return;
      }
    }
  }

  setActiveToSelectedOrFirst() {
    const items = this.dropdownContent().items();
    const selectedIndex = items.findIndex((item) => item.isSelected());

    if (selectedIndex !== -1 && !items[selectedIndex].disabled()) {
      this.activeIndex.set(selectedIndex);
      this.updateTabindexes();
      return;
    }

    const index = items.findIndex((item) => !item.disabled());

    if (index !== -1) {
      this.activeIndex.set(index);
      this.updateTabindexes();
    }
  }

  /** Focuses the active item. Returns whether there was one to focus. */
  focusActiveItem(): boolean {
    const index = this.activeIndex();
    if (index == null) return false;

    const items = this.dropdownContent().items();
    if (!items[index]) return false;

    const el = items[index].focusTarget();
    el.focus();
    el.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
    return true;
  }

  focusNextItem(fromEl: HTMLLIElement) {
    const fromIndex = this.findIndexByElement(fromEl);
    if (fromIndex === -1) return;

    const nextIndex = this.getNextEnabledIndex(fromIndex);
    if (nextIndex == null) {
      this.dropdownContent().footer()?.focus();
      return;
    }

    const items = this.dropdownContent().items();
    this.activeIndex.set(nextIndex);
    this.updateTabindexes();
    items[nextIndex].focus();
  }

  focusPrevItem(fromEl: HTMLLIElement) {
    const fromIndex = this.findIndexByElement(fromEl);
    if (fromIndex === -1) return;

    const prevIndex = this.getPrevEnabledIndex(fromIndex);
    if (prevIndex == null) {
      this.dropdownContent().header()?.focus();
      return;
    }

    const items = this.dropdownContent().items();
    this.activeIndex.set(prevIndex);
    this.updateTabindexes();
    items[prevIndex].focus();
  }

  updateTabindexes() {
    if (!this.dropdownContent().isWidget()) return;

    const items = this.dropdownContent().items();
    const role = this.dropdownContent().dropdownRole();
    const active = this.activeIndex();

    items.forEach((item, i) => {
      if (i === active && !item.disabled()) {
        item.setTabindex("0");
      } else if (role === "listbox" && item.disabled()) {
        item.setTabindex(null);
      } else {
        item.setTabindex("-1");
      }
    });
  }

  /** Moves focus to the first focusable element in the panel. */
  focusPanelStart() {
    this.panelFocusables()[0]?.focus();
  }

  onPanelKeydown(event: KeyboardEvent) {
    // Widget content is driven by its items' own key handling, and a plain
    // `list` renders in document order, so Tab out of it belongs to the
    // browser.
    if (
      this.dropdownContent().isWidget() ||
      event.key !== "Escape" ||
      event.defaultPrevented
    ) {
      return;
    }

    event.preventDefault();
    this.closeAndFocusTrigger();
  }

  private panelFocusables(): HTMLElement[] {
    return getFocusableElements(this.dropdownContent().host.nativeElement);
  }

  closeAndFocusTrigger() {
    this.moveFocusOut(this.dropdownTrigger().focusableElement);
  }

  private setupScrollListener() {
    this.cleanupScrollListener();

    this.scrollListener = this.renderer.listen(
      this.document,
      "scroll",
      (event: Event) => {
        if (!this.isOpen()) return;

        // Scrolling the dropdown panel itself must not close it
        const contentEl = this.dropdownContent().host.nativeElement;
        const target = event.target as Node | null;
        if (target && contentEl.contains(target)) return;

        this.hideDropdown();
      },
      { capture: true, passive: true },
    );
  }

  private cleanupScrollListener() {
    if (this.scrollListener) {
      this.scrollListener();
      this.scrollListener = undefined;
    }
  }

  private findIndexByElement(el: HTMLLIElement): number {
    return this.dropdownContent()
      .items()
      .findIndex((item) => item.host.nativeElement === el);
  }

  private getNextEnabledIndex(fromIndex: number): number | null {
    const items = this.dropdownContent().items();

    for (let i = fromIndex + 1; i < items.length; i++) {
      if (!items[i].disabled()) return i;
    }

    return null;
  }

  private getPrevEnabledIndex(fromIndex: number): number | null {
    const items = this.dropdownContent().items();

    for (let i = fromIndex - 1; i >= 0; i--) {
      if (!items[i].disabled()) return i;
    }

    return null;
  }
}
