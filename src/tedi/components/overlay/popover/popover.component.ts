import { DOCUMENT } from "@angular/common";
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  input,
  inject,
  DestroyRef,
  Renderer2,
  computed,
  viewChild,
  signal,
  contentChild,
} from "@angular/core";
import {
  OverlayModule,
  CdkConnectedOverlay,
  ConnectedOverlayPositionChange,
} from "@angular/cdk/overlay";
import { OVERLAY_ROOT_SELECTOR } from "../floating-overlay/floating-position-strategy";
import { FloatingOverlayDirective } from "../floating-overlay/floating-overlay.directive";
import {
  OverlayPosition,
  OverlaySide,
  toConnectedPositions,
  getPlacementFromPositionChange,
  calculateArrowOffset,
  HorizontalPushHandler,
} from "../overlay-position.util";
import { PopoverTriggerDirective } from "./popover-trigger/popover-trigger.directive";
import { getFocusableElements } from "../../../utils/elements.util";
import { PopoverContentComponent } from "./popover-content/popover-content.component";

export type PopoverPosition = OverlayPosition;
export type PopoverOpenWith = "click" | "hover";
export type PopoverDelay = 0 | 100 | 200 | 300;

let popoverIdCounter = 0;

@Component({
  standalone: true,
  selector: "tedi-popover",
  imports: [OverlayModule, FloatingOverlayDirective],
  templateUrl: "./popover.component.html",
  styleUrl: "./popover.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: "tedi-popover",
  },
})
export class PopoverComponent {
  /**
   * The position of the popover relative to the trigger element.
   * @default top
   */
  readonly position = input<PopoverPosition>("top");
  /**
   * How the popover is opened. With `hover` it also opens on trigger focus, and
   * clicking the trigger does not toggle it.
   * @default click
   */
  readonly openWith = input<PopoverOpenWith>("click");
  /**
   * Time in ms the pointer has to stay over the trigger before the popover opens on hover.
   * Only applies with `openWith="hover"`. Focus opens it right away, and closing is not affected.
   * @default 0
   */
  readonly delay = input<PopoverDelay>(0);
  /**
   * Flip to the opposite side when the popover would overflow the screen.
   * @default false
   */
  readonly preventOverflow = input(false);
  /**
   * Close the popover when clicking outside its content.
   * @default true
   */
  readonly dismissible = input(true);
  /**
   * Close the popover when the page scrolls.
   * @default false
   */
  readonly hideOnScroll = input(false);
  /**
   * Show an illustrative border on the arrow side.
   * @default false
   */
  readonly withBorder = input(false);
  /**
   * Show the arrow pointing to the trigger.
   * @default true
   */
  readonly withArrow = input(true);
  /**
   * Lock scrolling on the rest of the page while the popover is open.
   * @default false
   */
  readonly lockScroll = input(false);
  /**
   * Delay in ms before the popover closes when neither the trigger nor the
   * content is hovered. Only applies with `openWith="hover"`.
   * @default 100
   */
  readonly timeoutDelay = input(100);
  /**
   * Gap in px between the trigger and the popover. The arrow's gap is added on
   * top when `withArrow` is `true`.
   * @default 8
   */
  readonly offset = input(8);

  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);

  private readonly connectedOverlay = viewChild(CdkConnectedOverlay);
  readonly popoverTrigger = contentChild.required(PopoverTriggerDirective);
  private readonly popoverContent = contentChild.required(
    PopoverContentComponent,
  );

  readonly isOpen = signal(false);
  readonly currentPlacement = signal<OverlaySide>("top");
  readonly containerId = signal(`tedi-popover-${popoverIdCounter++}`);
  readonly isContentHovered = signal(false);
  readonly arrowLeft = signal<number | null>(null);
  readonly arrowTop = signal<number | null>(null);

  readonly overlayOrigin = computed(() => this.popoverTrigger().overlayOrigin);
  private readonly arrowOffset = computed(() => (this.withArrow() ? 12 : 0));

  readonly overlayPositions = computed(() => {
    const gap = this.offset() + this.arrowOffset();
    return toConnectedPositions(this.position(), this.preventOverflow()).map(
      (pos) => ({
        ...pos,
        offsetX: pos.offsetX ? Math.sign(pos.offsetX) * gap : pos.offsetX,
        offsetY: pos.offsetY ? Math.sign(pos.offsetY) * gap : pos.offsetY,
      }),
    );
  });

  readonly panelClasses = computed(() => {
    const classList = ["tedi-popover__container"];
    if (this.withBorder()) classList.push("tedi-popover__container--border");
    if (this.withArrow()) classList.push("tedi-popover__container--arrow");
    return classList.join(" ");
  });

  readonly ariaLabelledBy = computed(() => {
    return this.popoverContent().title()
      ? this.popoverContent().titleId
      : this.containerId() + "_trigger";
  });

  hideTimeout?: ReturnType<typeof setTimeout>;
  private showTimeout?: ReturnType<typeof setTimeout>;

  /** Whether this popover locked body scroll when it opened — read on close
   * so a mid-open change to the lockScroll input can't leave the lock stuck. */
  private lockedScrollAtOpen = false;
  /** True while `hidePopover` hands focus back to the trigger. */
  private restoringFocus = false;

  private keydownListener?: () => void;
  private scrollListener?: () => void;
  private focusinListener?: () => void;
  private mousedownListener?: () => void;

  private readonly horizontalPush = new HorizontalPushHandler(
    () => this.connectedOverlay()?.overlayRef?.overlayElement,
    () => this.updateArrowPosition(),
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.hideTimeout);
      clearTimeout(this.showTimeout);
      this.horizontalPush.detach();
      this.cleanupKeyboardNavigation();
      this.cleanupScrollListener();
      this.cleanupDismissListeners();
    });
  }

  showPopover() {
    // A pointer or focus coming back cancels a close that is still pending.
    clearTimeout(this.hideTimeout);
    clearTimeout(this.showTimeout);

    if (this.isOpen()) return;
    this.isOpen.set(true);

    this.lockedScrollAtOpen = this.lockScroll();
    if (this.lockedScrollAtOpen) {
      this.renderer.setStyle(this.document.body, "overflow", "hidden");
    }
  }

  /** Opens the popover for a pointer hover, after the `delay` has passed. */
  showPopoverOnHover() {
    const delay = this.delay();
    if (!delay) {
      this.showPopover();
      return;
    }

    clearTimeout(this.hideTimeout);
    if (this.isOpen()) return;

    clearTimeout(this.showTimeout);

    this.showTimeout = setTimeout(() => this.showPopover(), delay);
  }

  /** Opens the popover because the trigger got focus, unless focus is only being handed back by a close. */
  showPopoverOnFocus() {
    if (this.restoringFocus) return;
    this.showPopover();
  }

  /** Whether the node is inside this popover's own overlay. */
  isInOwnOverlay(node: Node | null): boolean {
    const overlayEl = this.connectedOverlay()?.overlayRef?.overlayElement;
    return !!node && !!overlayEl?.contains(node);
  }

  /**
   * Closes the popover after `timeoutDelay`, unless the pointer moves onto the
   * content or focus is inside it.
   */
  scheduleHide() {
    clearTimeout(this.showTimeout);
    clearTimeout(this.hideTimeout);
    if (this.isInOwnOverlay(this.document.activeElement)) return;

    this.hideTimeout = setTimeout(
      () => this.hidePopover(),
      this.timeoutDelay(),
    );
  }

  onOverlayAttach() {
    const overlayEl = this.connectedOverlay()?.overlayRef?.overlayElement;
    if (!overlayEl) return;

    const container = overlayEl.querySelector(
      ".tedi-popover__container",
    ) as HTMLElement;
    if (container) {
      // Leave focus alone if the content already moved it inside (e.g. time picker column).
      // A hover-opened popover never takes focus away from the page.
      if (this.openWith() === "click") {
        setTimeout(() => {
          if (!container.contains(this.document.activeElement)) {
            container.focus({ preventScroll: true });
          }
        });
      }
      this.setupKeyboardNavigation(container);
    }

    this.horizontalPush.attach();
    this.updateArrowPosition();

    if (this.hideOnScroll()) {
      this.setupScrollListener();
    }

    if (this.dismissible()) {
      this.setupDismissListeners();
    }
  }

  onPositionChange(change: ConnectedOverlayPositionChange) {
    this.currentPlacement.set(getPlacementFromPositionChange(change));
    this.horizontalPush.apply();
    this.updateArrowPosition();
  }

  hidePopover(focusTrigger?: boolean) {
    clearTimeout(this.showTimeout);

    if (!this.isOpen()) return;

    this.cleanupKeyboardNavigation();
    this.cleanupScrollListener();
    this.horizontalPush.detach();
    this.cleanupDismissListeners();
    this.isContentHovered.set(false);
    this.isOpen.set(false);

    if (this.lockedScrollAtOpen) {
      this.renderer.removeStyle(this.document.body, "overflow");
      this.lockedScrollAtOpen = false;
    }

    if (focusTrigger) {
      this.restoringFocus = true;
      try {
        this.popoverTrigger().host.nativeElement.focus({ preventScroll: true });
      } finally {
        this.restoringFocus = false;
      }
    }
  }

  togglePopover() {
    if (this.isOpen()) {
      this.hidePopover(true);
    } else {
      this.showPopover();
    }
  }

  private updateArrowPosition() {
    if (!this.withArrow()) return;
    const overlayEl = this.connectedOverlay()?.overlayRef?.overlayElement;
    const triggerEl = this.popoverTrigger().host.nativeElement;
    if (!overlayEl || !triggerEl) return;

    // Read the arrow's actual rendered size so the calculation stays correct
    // regardless of whether the SCSS uses px or rem and regardless of root
    // font-size. If the arrow isn't in the DOM yet (e.g. first
    // `updateArrowPosition` before the template projects it), bail out — the
    // subsequent `(positionChange)` call will retry with the real size.
    const arrowEl = overlayEl.querySelector<HTMLElement>(
      ".tedi-popover__arrow",
    );
    if (!arrowEl) return;

    const offset = calculateArrowOffset(
      this.currentPlacement(),
      triggerEl,
      overlayEl,
      arrowEl.offsetWidth,
    );
    this.arrowLeft.set(offset.left);
    this.arrowTop.set(offset.top);
  }

  private setupKeyboardNavigation(container: HTMLElement) {
    this.cleanupKeyboardNavigation();

    this.keydownListener = this.renderer.listen(
      container,
      "keydown",
      (e: KeyboardEvent) => {
        if (e.key === "Escape" && this.isOpen()) {
          e.preventDefault();
          this.hidePopover(true);
        }

        if (e.key === "Tab") {
          const focusableElements = getFocusableElements(container);
          const firstElement = focusableElements[0];
          const lastElement = focusableElements[focusableElements.length - 1];
          const activeElement = this.document.activeElement as HTMLElement;

          if (
            !e.shiftKey &&
            (activeElement === lastElement ||
              (activeElement === container && !focusableElements.length))
          ) {
            e.preventDefault();
            this.focusElementAfterTrigger();
          } else if (
            e.shiftKey &&
            (activeElement === firstElement || activeElement === container)
          ) {
            e.preventDefault();
            this.focusElementBeforeTrigger();
          }
        }
      },
    );
  }

  private cleanupKeyboardNavigation() {
    if (this.keydownListener) {
      this.keydownListener();
      this.keydownListener = undefined;
    }
  }

  private setupScrollListener() {
    this.cleanupScrollListener();

    this.scrollListener = this.renderer.listen(
      this.document,
      "scroll",
      (event: Event) => {
        if (!this.isOpen()) return;

        // Scrolling content inside the popover — or inside a nested overlay
        // opened from it — must not close it
        if (this.isInsideOverlay(event.target as Node | null)) return;

        this.hidePopover(false);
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

  private setupDismissListeners() {
    this.cleanupDismissListeners();

    this.focusinListener = this.renderer.listen(
      this.document,
      "focusin",
      (e: FocusEvent) => this.handleClosePopoverEvent(e),
    );

    this.mousedownListener = this.renderer.listen(
      this.document,
      "mousedown",
      (e: MouseEvent) => this.handleClosePopoverEvent(e),
    );
  }

  private cleanupDismissListeners() {
    if (this.focusinListener) {
      this.focusinListener();
      this.focusinListener = undefined;
    }

    if (this.mousedownListener) {
      this.mousedownListener();
      this.mousedownListener = undefined;
    }
  }

  /** Focusable elements on the page, excluding the popover's own overlay —
   * those are detached on close, so focusing them would drop focus to body. */
  private getPageFocusableElements(): HTMLElement[] {
    const overlayEl = this.connectedOverlay()?.overlayRef?.overlayElement;
    return getFocusableElements(this.document.body).filter(
      (el) => !overlayEl?.contains(el),
    );
  }

  private focusElementAfterTrigger() {
    const focusableElements = this.getPageFocusableElements();
    const triggerIndex = focusableElements.indexOf(
      this.popoverTrigger().host.nativeElement,
    );

    if (triggerIndex !== -1 && triggerIndex < focusableElements.length - 1) {
      const nextElement = focusableElements[triggerIndex + 1];
      this.hidePopover();
      setTimeout(() => nextElement.focus());
    }
  }

  private focusElementBeforeTrigger() {
    const focusableElements = this.getPageFocusableElements();
    const triggerIndex = focusableElements.indexOf(
      this.popoverTrigger().host.nativeElement,
    );

    if (triggerIndex > 0) {
      const previousElement = focusableElements[triggerIndex - 1];
      this.hidePopover();
      setTimeout(() => previousElement.focus());
    }
  }

  /**
   * Whether the target is inside this popover's own overlay or a child overlay
   * opened from within it — such interactions must not dismiss the popover.
   *
   * Child overlays (e.g. a date-picker month dropdown) render in their own pane,
   * stacked ON TOP (after this pane in DOM order). An overlay stacked BELOW
   * (e.g. a tedi-modal hosting this popover) precedes this pane, so clicking it
   * must dismiss.
   */
  private isInsideOverlay(target: Node | null): boolean {
    if (!target || !(target instanceof Element)) return false;

    const overlayEl = this.connectedOverlay()?.overlayRef?.overlayElement;
    if (!overlayEl) return false;
    if (overlayEl.contains(target)) return true;

    if (!target.closest(OVERLAY_ROOT_SELECTOR)) return false;

    return !!(
      overlayEl.compareDocumentPosition(target) &
      Node.DOCUMENT_POSITION_FOLLOWING
    );
  }

  private handleClosePopoverEvent(e: Event) {
    const triggerEl = this.popoverTrigger().host.nativeElement;
    const target = e.target as HTMLElement | null;

    if (!target || triggerEl.contains(target) || this.isInsideOverlay(target)) {
      return;
    }

    this.hidePopover(true);
  }
}
