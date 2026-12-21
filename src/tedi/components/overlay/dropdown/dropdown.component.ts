import {
  Component,
  forwardRef,
  input,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  contentChild,
  signal,
  computed,
  OnDestroy,
  inject,
  PLATFORM_ID,
  model,
  Renderer2,
} from "@angular/core";
import { OverlayContainer, OverlayModule } from "@angular/cdk/overlay";
import { FloatingOverlayDirective } from "../floating-overlay/floating-overlay.directive";
import { DOCUMENT, isPlatformBrowser } from "@angular/common";
import { DropdownTriggerDirective } from "./dropdown-trigger/dropdown-trigger.directive";
import { DropdownContentComponent } from "./dropdown-content/dropdown-content.component";
import { DROPDOWN_API } from "./dropdown.tokens";
import { DropdownOverlayContainer } from "./dropdown-overlay-container";
import { getFocusableElements } from "../../../utils/elements.util";
import {
  OverlayPosition,
  toConnectedPositions,
} from "../overlay-position.util";

export type DropdownPosition = OverlayPosition;

let dropdownIdCounter = 0;

@Component({
  standalone: true,
  selector: "tedi-dropdown",
  imports: [OverlayModule, FloatingOverlayDirective],
  templateUrl: "./dropdown.component.html",
  styleUrl: "./dropdown.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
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
export class DropdownComponent implements OnDestroy {
  /** Current value of dropdown (used with listbox) */
  readonly value = model<string>();

  /**
   * The position of the dropdown relative to the trigger element.
   * @default bottom-start
   */
  readonly position = input<DropdownPosition>("bottom-start");

  /**
   * Should position to opposite direction when overflowing screen?
   * @default true
   */
  readonly preventOverflow = input(true);

  /**
   * Gap in px between the trigger and the dropdown panel.
   * @default 4
   */
  readonly offset = input(4);

  /**
   * Does the dropdown hide when the page scrolls?
   * @default false
   */
  readonly hideOnScroll = input(false);

  readonly dropdownTrigger = contentChild.required(DropdownTriggerDirective);
  readonly dropdownContent = contentChild.required(DropdownContentComponent);

  private readonly activeIndex = signal<number | null>(null);
  readonly containerId = signal(`tedi-dropdown-${dropdownIdCounter++}`);
  readonly isOpen = signal(false);
  readonly triggerWidth = signal<number | null>(null);

  readonly overlayOrigin = computed(() => this.dropdownTrigger().overlayOrigin);

  readonly overlayPositions = computed(() => {
    const offset = this.offset();
    return toConnectedPositions(this.position(), this.preventOverflow()).map(
      (pos) => ({
        ...pos,
        offsetX: pos.offsetX ? Math.sign(pos.offsetX) * offset : pos.offsetX,
        offsetY: pos.offsetY ? Math.sign(pos.offsetY) * offset : pos.offsetY,
      }),
    );
  });

  readonly triggerWidthVar = computed(() => {
    const w = this.triggerWidth();
    return w ? `${w}px` : null;
  });

  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);
  private readonly overlayContainer = inject(DropdownOverlayContainer);
  private scrollListener?: () => void;
  private skipNextGestureOutsideClick = false;
  private pressingTrigger = false;

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      document.addEventListener("focusin", this.handleFocusOut, true);
      document.addEventListener("pointerdown", this.handlePointerDown, true);
      document.addEventListener("click", this.handleClick, true);
      document.addEventListener("pointercancel", this.handleClick, true);
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      document.removeEventListener("focusin", this.handleFocusOut, true);
      document.removeEventListener("pointerdown", this.handlePointerDown, true);
      document.removeEventListener("click", this.handleClick, true);
      document.removeEventListener("pointercancel", this.handleClick, true);
    }
    this.cleanupScrollListener();
  }

  showDropdown(initialFocus: "selected" | "first" | "last" = "selected") {
    if (this.isOpen()) return;

    // A plain `list` is content, not a widget, so it renders where it sits in
    // the DOM and keeps its place in reading order.
    this.overlayContainer.setInline(!this.dropdownContent().isWidget());

    const width = this.dropdownTrigger()?.host.nativeElement.offsetWidth;
    if (width) {
      this.triggerWidth.set(width);
    }

    this.isOpen.set(true);
    this.skipNextGestureOutsideClick = true;

    if (this.hideOnScroll()) {
      this.setupScrollListener();
    }

    // A plain `list` has no active item and no roving tabindex: opening it just
    // moves focus to its first link.
    if (!this.dropdownContent().isWidget()) {
      setTimeout(() => {
        if (this.isOpen()) this.focusPanelStart();
      });
      return;
    }

    this.setActiveToSelectedOrFirst();

    // Deferred so the overlay content is attached before focusing
    setTimeout(() => {
      if (initialFocus === "first") {
        this.focusFirstItem();
      } else if (initialFocus === "last") {
        this.focusLastItem();
      } else {
        this.focusActiveItem();
      }
    });
  }

  hideDropdown() {
    if (this.isOpen()) {
      this.cleanupScrollListener();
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

  handlePointerDown = (event: PointerEvent) => {
    const triggerEl = this.dropdownTrigger()?.host.nativeElement;
    this.pressingTrigger = !!triggerEl?.contains(event.target as Node);
  };

  handleClick = () => {
    this.pressingTrigger = false;
  };

  handleFocusOut = (event: FocusEvent) => {
    if (!this.isOpen()) return;

    const target = event.target as HTMLElement;

    const triggerEl = this.dropdownTrigger().host.nativeElement;
    const contentEl = this.dropdownContent().host.nativeElement;

    // Safari doesn't focus a tapped button: focus goes to its nearest focusable
    // ancestor (e.g. a dialog container) before the click. Closing here would
    // let that click reopen the panel, so a toggling tap could never close it.
    // Only a press on the trigger counts: Shift+Tab onto a focusable wrapper closes.
    const pressed = this.pressingTrigger;
    this.pressingTrigger = false;
    const focusedInside =
      triggerEl.contains(target) ||
      contentEl.contains(target) ||
      (pressed && target.contains(triggerEl));

    if (!focusedInside) {
      this.hideDropdown();
    }
  };

  tabOutOfDropdown(shiftKey: boolean) {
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
   * `focusin`; the explicit call covers a target that refuses focus.
   */
  private moveFocusOut(target: HTMLElement) {
    target.focus();
    this.hideDropdown();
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
    const selectedIndex = items.findIndex(
      (item) => item.value() === this.value(),
    );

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

  focusActiveItem() {
    const index = this.activeIndex();
    if (index == null) return;

    const items = this.dropdownContent().items();
    if (!items[index]) return;

    const el = items[index].focusTarget();
    el.focus();
    el.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  }

  focusNextItem(fromEl: HTMLLIElement) {
    const fromIndex = this.findIndexByElement(fromEl);
    if (fromIndex === -1) return;

    const nextIndex = this.getNextEnabledIndex(fromIndex);
    if (nextIndex == null) return;

    const items = this.dropdownContent().items();
    this.activeIndex.set(nextIndex);
    this.updateTabindexes();
    items[nextIndex].focus();
  }

  focusPrevItem(fromEl: HTMLLIElement) {
    const fromIndex = this.findIndexByElement(fromEl);
    if (fromIndex === -1) return;

    const prevIndex = this.getPrevEnabledIndex(fromIndex);
    if (prevIndex == null) return;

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
    if (this.dropdownContent().isWidget() || event.key !== "Escape") return;

    event.preventDefault();
    this.closeAndFocusTrigger();
  }

  private panelFocusables(): HTMLElement[] {
    return getFocusableElements(this.dropdownContent().host.nativeElement);
  }

  private closeAndFocusTrigger() {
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
