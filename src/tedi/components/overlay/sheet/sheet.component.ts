import {
  afterNextRender,
  ApplicationRef,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  model,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  signal,
  TemplateRef,
  untracked,
  viewChild,
  ViewContainerRef,
  ViewEncapsulation,
} from "@angular/core";
import { DOCUMENT, isPlatformBrowser, NgTemplateOutlet } from "@angular/common";
import { _IdGenerator, FocusTrap, FocusTrapFactory } from "@angular/cdk/a11y";
import { hasModifierKey } from "@angular/cdk/keycodes";
import { Overlay, OverlayRef } from "@angular/cdk/overlay";
import { TemplatePortal } from "@angular/cdk/portal";
import { Subscription } from "rxjs";
import { TediTranslationService } from "../../../services/translation/translation.service";
import { SheetContentDirective } from "./sheet-content.directive";
import { SHEET_GROUP, SheetNavigationDirection } from "./sheet-group.directive";
import { SheetTriggerDirective } from "./sheet-trigger.directive";

export type SheetRole = "dialog" | "alertdialog";

type SheetStatus = "closed" | "initial" | "open" | "close";

const CLOSE_DURATION = 300;
const DRAG_DISMISS_THRESHOLD = 120;
const DRAG_EXPAND_THRESHOLD = 40;
// A press only becomes a drag after moving this far, so a tap on the header stays a tap.
const DRAG_START_THRESHOLD_TOUCH = 10;
const DRAG_START_THRESHOLD_MOUSE = 2;
const DRAG_ZONE_SELECTOR = ".tedi-sheet__handle-zone, .tedi-sheet-header";
const NO_DRAG_SELECTOR = [
  "a[href]",
  "button",
  "input",
  "select",
  "textarea",
  "label",
  '[contenteditable]:not([contenteditable="false"])',
  '[role="button"]',
  '[role="link"]',
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

const closestInside = (target: Element, selector: string, panel: Element) => {
  const match = target.closest(selector);
  return match !== null && match !== panel && panel.contains(match);
};

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  panel: HTMLElement;
}

/**
 * Bottom sheet dialog. Holds an optional `tediSheetTrigger` and the panel
 * content in `<ng-template tediSheetContent>`.
 */
@Component({
  standalone: true,
  selector: "tedi-sheet",
  imports: [NgTemplateOutlet],
  templateUrl: "./sheet.component.html",
  styleUrl: "./sheet.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: SHEET_GROUP, useValue: null }],
  host: {
    class: "tedi-sheet",
    // `role` is an input; Angular would also write a static `role` attribute to the host.
    "[attr.role]": "null",
    "(window:blur)": "resetDrag()",
  },
})
export class SheetComponent implements OnDestroy {
  /**
   * Whether the sheet is open. Use `[(open)]` to keep it in sync with closing
   * by the close button, backdrop, Escape or dragging.
   * @default false
   */
  readonly open = model(false);

  /**
   * Whether the sheet is collapsed to its header. The body and footer are
   * hidden rather than removed, so their state survives.
   * @default false
   */
  readonly collapsed = model(false);

  /**
   * Close the sheet on a click outside it. Ignored while the sheet is collapsed
   * in a `tedi-sheet-group`.
   * @default true
   */
  readonly closeOnBackdropClick = input(true, { transform: booleanAttribute });

  /**
   * Close the sheet on Escape. While collapsed, only when focus is inside the sheet.
   * @default true
   */
  readonly closeOnEscape = input(true, { transform: booleanAttribute });

  /**
   * Use `alertdialog` for interruptive confirmations.
   * @default dialog
   */
  readonly role = input<SheetRole>("dialog");

  private readonly appRef = inject(ApplicationRef);
  private readonly overlay = inject(Overlay);
  private readonly viewContainerRef = inject(ViewContainerRef);
  private readonly focusTrapFactory = inject(FocusTrapFactory);
  private readonly injector = inject(Injector);
  private readonly ngZone = inject(NgZone);
  private readonly document = inject(DOCUMENT);
  private readonly idGenerator = inject(_IdGenerator);
  private readonly translationService = inject(TediTranslationService);
  private readonly group = inject(SHEET_GROUP, {
    optional: true,
    skipSelf: true,
  });

  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly content = contentChild(SheetContentDirective);
  private readonly trigger = contentChild(SheetTriggerDirective, {
    read: ElementRef,
  });
  private readonly panelTemplate =
    viewChild.required<TemplateRef<unknown>>("panelTemplate");
  private readonly panel = viewChild<ElementRef<HTMLElement>>("panel");

  /** @internal */
  readonly panelId = this.idGenerator.getId("tedi-sheet-");
  /** @internal */
  readonly titleId = this.idGenerator.getId("tedi-sheet-title-");
  /** @internal Set by `<tedi-sheet-header>` while it renders a title. */
  readonly hasTitle = signal(false);

  /** @internal Whether this sheet is the visible panel. */
  readonly presented = computed(
    () => this.open() && (!this.group || this.group.state().active === this),
  );

  /** @internal */
  readonly navigation = computed(() => {
    const sheets = this.group?.state().sheets;
    if (!sheets || sheets.length < 2) return null;
    const index = sheets.indexOf(this);
    return index < 0 ? null : { position: index + 1, total: sheets.length };
  });

  private readonly dockedInGroup = computed(
    () => !!this.group && this.collapsed(),
  );
  protected readonly trapFocus = computed(
    () => !!this.content()?.trapFocus() && !this.dockedInGroup(),
  );
  private readonly lockScroll = computed(
    () => !!this.content()?.lockScroll() && !this.dockedInGroup(),
  );
  protected readonly status = signal<SheetStatus>("closed");
  protected readonly closeLabel = this.translationService.track("close");

  private overlayRef: OverlayRef | null = null;
  private overlayEvents: Subscription | null = null;
  private scrollLocked = false;
  private focusTrap: FocusTrap | null = null;
  private previouslyFocused: HTMLElement | null = null;
  private closeTimer: ReturnType<typeof setTimeout> | undefined;
  private initialized = false;

  private dragState: DragState | null = null;
  private readonly dragOffset = signal(0);
  private readonly dragging = signal(false);
  // From the press, not the drag threshold: the panel holds the pointer from then on, so its cursor shows.
  protected readonly grabbing = signal(false);
  private readonly snapIndex = signal<number | null>(null);

  private readonly snaps = computed(() =>
    [...(this.content()?.snapPoints() ?? [])].sort((a, b) => a - b),
  );

  // The page stays undimmed while the sheet is collapsed, so it can still be used.
  protected readonly showBackdrop = computed(
    () => !!this.content()?.showOverlay() && !this.collapsed(),
  );

  // Snap points are suspended while collapsed, so the panel shrinks to its header and an upward drag expands it.
  private readonly hasSnaps = computed(
    () => this.snaps().length > 0 && !this.collapsed(),
  );

  private readonly currentSnap = computed(() => {
    const snaps = this.snaps();
    const index =
      this.snapIndex() ??
      this.content()?.defaultSnapPoint() ??
      snaps.length - 1;
    return snaps[Math.max(0, Math.min(index, snaps.length - 1))] ?? 1;
  });

  protected readonly labelledBy = computed(
    () =>
      this.content()?.ariaLabelledBy() ??
      (this.hasTitle() ? this.titleId : null),
  );

  protected readonly ariaLabel = computed(() =>
    this.labelledBy() ? null : (this.content()?.ariaLabel() ?? null),
  );

  protected readonly panelStyle = computed(() => {
    const content = this.content();
    const style: Record<string, string> = {};
    const minHeight = content?.minHeight();

    if (minHeight && !this.collapsed()) {
      style["min-height"] = minHeight;
    }

    if (this.hasSnaps()) {
      const snaps = this.snaps();
      const maxSnap = snaps[snaps.length - 1];
      style["max-height"] = `${maxSnap * 100}dvh`;

      if (this.dragging()) {
        const height = Math.min(
          this.snapHeight(maxSnap),
          Math.max(0, this.snapHeight(this.currentSnap()) - this.dragOffset()),
        );
        style["height"] = `${height}px`;
        style["transition"] = "none";
      } else {
        style["height"] = `${this.currentSnap() * 100}dvh`;
      }
    } else {
      const maxHeight = content?.maxHeight();
      if (maxHeight) {
        style["max-height"] = maxHeight;
      }

      if (this.dragOffset() > 0) {
        style["--tedi-sheet-drag-offset"] = `${this.dragOffset()}px`;
        style["transition"] = "none";
      }
    }

    return style;
  });

  constructor() {
    this.group?.register(this);
    if (this.group) {
      effect(() => {
        const open = this.open();
        untracked(() => {
          const focused = this.isBrowser ? this.document.activeElement : null;
          const focusInside =
            !focused ||
            focused === this.document.body ||
            !!this.panel()?.nativeElement.contains(focused);
          this.group?.setOpen(this, open, {
            opener: focused instanceof HTMLElement ? focused : undefined,
            focusInside,
          });
        });
      });

      effect(() => {
        if (!this.presented()) return;
        const lockScroll = this.lockScroll();
        const trapFocus = this.trapFocus();
        afterNextRender(
          () => {
            if (
              !this.presented() ||
              lockScroll !== this.lockScroll() ||
              trapFocus !== this.trapFocus()
            )
              return;
            // Release the outgoing sheet's shared CDK scroll lock before acquiring it here.
            this.setScrollLock(lockScroll);
            if (!this.focusTrap) return;
            const enableTrap =
              trapFocus && !this.focusTrap.enabled && this.status() === "open";
            this.focusTrap.enabled = trapFocus;
            const panel = this.panel()?.nativeElement;
            if (
              enableTrap &&
              panel &&
              !panel.contains(this.document.activeElement)
            ) {
              this.focusPanel(panel);
            }
          },
          { injector: this.injector },
        );
      });
    }

    effect(() => {
      const open = this.open();
      const presented = this.presented();
      untracked(() => {
        if (presented) this.show();
        else if (open) this.suspend();
        else this.hide();
      });
      this.initialized = true;
    });

    effect(() => {
      this.presented();
      this.collapsed();
      this.content()?.showHandle();
      untracked(() => this.resetDrag());
    });
  }

  ngOnDestroy(): void {
    this.group?.setOpen(this, false);
    this.group?.unregister(this);
    clearTimeout(this.closeTimer);
    this.resetDrag();
    this.overlayEvents?.unsubscribe();
    this.focusTrap?.destroy();
    this.overlayRef?.dispose();
  }

  /** Close the sheet. */
  close(): void {
    this.open.set(false);
  }

  /** Open the sheet if it's closed, and close it if it's open. */
  toggle(): void {
    this.open.update((open) => !open);
  }

  /** @internal */
  containsTrigger(target: Node): boolean {
    return !!this.trigger()?.nativeElement.contains(target);
  }

  /** @internal */
  activateFromTrigger(toggle: boolean): void {
    if (this.group && this.open() && !this.presented()) {
      this.group.activate(this);
    } else if (toggle || !this.open()) {
      this.toggle();
    }
  }

  /** @internal */
  move(direction: SheetNavigationDirection): void {
    this.group?.move(direction);
  }

  protected onOverlayClick(event: MouseEvent): void {
    if (
      event.target === event.currentTarget &&
      this.closeOnBackdropClick() &&
      !this.dockedInGroup()
    ) {
      this.close();
    }
  }

  private show(): void {
    if (!this.isBrowser) return;

    const content = this.content();
    if (!content) return;

    clearTimeout(this.closeTimer);

    const autoFocus = this.initialized;
    const active = this.document.activeElement;
    this.previouslyFocused =
      active instanceof HTMLElement && active !== this.document.body
        ? active
        : null;

    const overlayRef = this.getOverlayRef();
    if (!overlayRef.hasAttached()) {
      overlayRef.attach(
        new TemplatePortal(this.panelTemplate(), this.viewContainerRef),
      );
    }

    if (!this.group) this.setScrollLock(this.lockScroll());
    this.subscribeToOverlay(overlayRef);

    // Switched to from another grouped sheet, or reopened while still closing, it shows from where it is instead of sliding in from the bottom.
    this.status.set(
      this.group?.state().switching || this.status() === "close"
        ? "open"
        : "initial",
    );

    afterNextRender(
      () => {
        if (!this.presented()) return;

        const panel = this.panel()?.nativeElement;
        if (!panel) return;

        this.focusTrap ??= this.focusTrapFactory.create(panel);
        this.focusTrap.enabled = this.trapFocus();

        const direction = this.group?.state().direction;
        const arrow = direction
          ? panel.querySelector<HTMLElement>(
              `[data-sheet-navigation="${direction}"]`,
            )
          : null;
        if (arrow) {
          arrow.focus({ preventScroll: true });
        } else if (autoFocus && !this.group?.state().keepFocus) {
          this.focusPanel(panel);
        }

        // Lay the panel out at its closed position first, so the slide-in transition runs.
        panel.getBoundingClientRect();
        this.status.set("open");
      },
      { injector: this.injector },
    );
  }

  private hide(): void {
    if (!this.isBrowser) return;
    if (this.status() === "closed") {
      if (this.group) this.detachContent();
      return;
    }

    // Another grouped sheet takes over at once. The last one slides out like a single sheet.
    const switching = !!this.group
      ?.state()
      .sheets.some((sheet) => sheet !== this && sheet.open());
    this.status.set(switching ? "closed" : "close");
    this.deactivateOverlay();

    if (
      this.content()?.returnFocus() !== false &&
      !this.group?.state().sheets.some((sheet) => sheet.open())
    ) {
      this.restoreFocus();
    }

    if (switching) {
      this.detachContent();
      return;
    }

    this.closeTimer = setTimeout(() => {
      this.status.set("closed");

      this.detachContent();
    }, CLOSE_DURATION);
  }

  private suspend(): void {
    clearTimeout(this.closeTimer);
    this.status.set("closed");
    this.deactivateOverlay();
  }

  private deactivateOverlay(): void {
    this.setScrollLock(false);
    this.overlayEvents?.unsubscribe();
    this.overlayEvents = null;
    if (this.focusTrap) this.focusTrap.enabled = false;
  }

  private detachContent(): void {
    if (this.content()?.keepMounted()) return;
    this.focusTrap?.destroy();
    this.focusTrap = null;
    this.overlayRef?.detach();
  }

  private setScrollLock(lock: boolean): void {
    if (!this.overlayRef || lock === this.scrollLocked) return;
    this.scrollLocked = lock;
    this.overlayRef.updateScrollStrategy(
      lock
        ? this.overlay.scrollStrategies.block()
        : this.overlay.scrollStrategies.noop(),
    );
  }

  private focusPanel(panel: HTMLElement): void {
    if (!this.focusTrap?.focusInitialElement({ preventScroll: true })) {
      panel.focus({ preventScroll: true });
    }
  }

  /** Only while focus is still in the sheet (or lost), so closing a docked sheet doesn't pull focus back from the page. */
  private restoreFocus(): void {
    const panel = this.panel()?.nativeElement;
    const active = this.document.activeElement;

    if (active && active !== this.document.body && !panel?.contains(active)) {
      return;
    }

    const trigger = this.trigger()?.nativeElement;
    const target = this.group
      ? (trigger ?? this.group.state().opener)
      : (this.previouslyFocused ?? trigger);
    target?.focus({
      preventScroll: true,
    });
  }

  private getOverlayRef(): OverlayRef {
    if (this.overlayRef) return this.overlayRef;

    const overlayRef = this.overlay.create({
      positionStrategy: this.overlay.position().global().top("0").left("0"),
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      width: "100%",
      height: "100%",
      panelClass: "tedi-sheet-pane",
    });

    this.overlayRef = overlayRef;
    return overlayRef;
  }

  private subscribeToOverlay(overlayRef: OverlayRef): void {
    if (this.overlayEvents) return;
    const events = new Subscription();
    events.add(
      overlayRef.keydownEvents().subscribe((event) => {
        // While collapsed, Escape closes the sheet only from inside it, so Escape on the page leaves it open.
        const fromInside =
          event.target instanceof Node &&
          !!this.panel()?.nativeElement.contains(event.target);
        if (
          event.key === "Escape" &&
          !hasModifierKey(event) &&
          this.presented() &&
          this.closeOnEscape() &&
          (!this.collapsed() || fromInside)
        ) {
          event.preventDefault();
          this.close();
        }
      }),
    );

    // Without a backdrop the page receives the clicks, so they arrive here as outside the pane.
    events.add(
      overlayRef.outsidePointerEvents().subscribe((event) => {
        const target = event.target;

        // In a group, another sheet's trigger switches sheets instead of closing this one.
        const onTrigger =
          target instanceof Node &&
          (this.group?.isTrigger(target) ?? this.containsTrigger(target));
        // A click inside an overlay stacked above the sheet, e.g. a confirmation modal.
        const inOtherOverlay =
          target instanceof Element &&
          !!target.closest(".cdk-overlay-container");

        if (
          !this.presented() ||
          this.dockedInGroup() ||
          !this.closeOnBackdropClick() ||
          onTrigger ||
          inOtherOverlay
        ) {
          return;
        }
        this.close();
        // Records the closed state in the host's `[(open)]` binding before the clicked
        // element's own handler runs, so a button that sets `open` back to true reopens the sheet.
        this.appRef.tick();
      }),
    );
    this.overlayEvents = events;
  }

  private snapHeight(snap: number): number {
    return snap * (this.document.defaultView?.innerHeight ?? 0);
  }

  private canStartDrag(event: PointerEvent): boolean {
    const { target, currentTarget } = event;

    return (
      this.open() &&
      !!this.content()?.showHandle() &&
      event.button === 0 &&
      !event.ctrlKey &&
      this.dragState === null &&
      target instanceof Element &&
      currentTarget instanceof Element &&
      closestInside(target, DRAG_ZONE_SELECTOR, currentTarget) &&
      !closestInside(target, NO_DRAG_SELECTOR, currentTarget)
    );
  }

  protected onDragStart(event: PointerEvent): void {
    const panel = event.currentTarget;
    if (!(panel instanceof HTMLElement) || !this.canStartDrag(event)) return;

    this.dragState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      panel,
    };
    this.grabbing.set(true);

    // Captured from the press, so a quick flick off the small collapsed header still reaches the panel.
    panel.setPointerCapture(event.pointerId);

    // Outside Angular, so moves that don't become a drag don't run change detection.
    this.ngZone.runOutsideAngular(() => {
      panel.addEventListener("pointermove", this.onDragMove);
      panel.addEventListener("pointerup", this.onDragEnd);
      panel.addEventListener("pointercancel", this.onDragCancel);
      panel.addEventListener("lostpointercapture", this.onDragCancel);
    });
  }

  private onDragMove = (event: PointerEvent): void => {
    const drag = this.dragState;
    if (drag?.pointerId !== event.pointerId) return;

    if (event.pointerType === "mouse" && (event.buttons & 1) === 0) {
      this.resetDrag();
      return;
    }

    const delta = event.clientY - drag.startY;

    if (!this.dragging()) {
      const deltaX = event.clientX - drag.startX;
      const threshold =
        event.pointerType === "touch"
          ? DRAG_START_THRESHOLD_TOUCH
          : DRAG_START_THRESHOLD_MOUSE;

      if (Math.max(Math.abs(delta), Math.abs(deltaX)) < threshold) return;

      if (Math.abs(deltaX) > Math.abs(delta)) {
        this.resetDrag();
        return;
      }

      this.dragging.set(true);
    }

    this.dragOffset.set(this.hasSnaps() ? delta : Math.max(0, delta));
  };

  private onDragEnd = (event: PointerEvent): void => {
    const drag = this.dragState;
    if (drag?.pointerId !== event.pointerId) return;

    const dragged = this.dragging();
    const delta = event.clientY - drag.startY;
    this.resetDrag();
    if (!dragged) return;

    this.ngZone.run(() => {
      if (this.hasSnaps()) {
        this.settleOnSnap(this.snapHeight(this.currentSnap()) - delta);
      } else if (this.collapsed() && delta < -DRAG_EXPAND_THRESHOLD) {
        this.collapsed.set(false);
      } else if (delta > DRAG_DISMISS_THRESHOLD) {
        this.close();
      }
    });
  };

  private onDragCancel = (event: PointerEvent): void => {
    if (this.dragState?.pointerId === event.pointerId) this.resetDrag();
  };

  // A native drag, e.g. of selected text, sends `pointercancel`, which would end the sheet drag.
  protected onNativeDragStart(event: DragEvent): void {
    if (this.dragState) event.preventDefault();
  }

  protected resetDrag(): void {
    const drag = this.dragState;
    if (!drag) return;

    this.dragState = null;
    this.grabbing.set(false);
    this.dragging.set(false);
    this.dragOffset.set(0);

    const { panel, pointerId } = drag;
    panel.removeEventListener("pointermove", this.onDragMove);
    panel.removeEventListener("pointerup", this.onDragEnd);
    panel.removeEventListener("pointercancel", this.onDragCancel);
    panel.removeEventListener("lostpointercapture", this.onDragCancel);

    if (panel.hasPointerCapture(pointerId)) {
      panel.releasePointerCapture(pointerId);
    }
  }

  private settleOnSnap(height: number): void {
    const snaps = this.snaps();

    if (height < this.snapHeight(snaps[0]) - DRAG_DISMISS_THRESHOLD) {
      this.close();
      return;
    }

    let nearest = 0;
    let best = Infinity;
    snaps.forEach((snap, index) => {
      const distance = Math.abs(this.snapHeight(snap) - height);
      if (distance < best) {
        best = distance;
        nearest = index;
      }
    });

    this.snapIndex.set(nearest);
    this.content()?.snapPointChange.emit(snaps[nearest]);
  }
}
