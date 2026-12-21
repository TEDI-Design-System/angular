import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  effect,
  ElementRef,
  forwardRef,
  inject,
  input,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  signal,
  viewChild,
  ViewEncapsulation,
} from "@angular/core";
import { isPlatformBrowser } from "@angular/common";

import { TextComponent } from "../../../base/text/text.component";
import { CollapseButtonComponent } from "../../../buttons/collapse-button/collapse-button.component";
import { TediTranslationService } from "../../../../services/translation/translation.service";
import { SheetComponent } from "../../../overlay/sheet/sheet.component";
import { SheetTriggerDirective } from "../../../overlay/sheet/sheet-trigger.directive";
import { SheetContentDirective } from "../../../overlay/sheet/sheet-content.directive";
import { SheetHeaderComponent } from "../../../overlay/sheet/sheet-header/sheet-header.component";
import { SheetBodyComponent } from "../../../overlay/sheet/sheet-body/sheet-body.component";
import {
  DRAG_EXPAND_THRESHOLD,
  dragStartThreshold,
} from "../../../overlay/sheet/sheet-drag";
import { TableOfContentsComponent } from "../table-of-contents.component";
import { TableOfContentsItemComponent } from "../table-of-contents-item/table-of-contents-item.component";

/**
 * Mobile variant of `tedi-table-of-contents`: a bottom bar that opens the list
 * in a `tedi-sheet`. Takes the same `tedi-table-of-contents-item`
 * children as the desktop card; render it on small viewports.
 *
 * It provides itself as `TableOfContentsComponent` so the projected items
 * resolve their context (`activeId`, `numbered`, `items`) exactly as they do
 * inside the desktop component.
 */
@Component({
  selector: "tedi-table-of-contents-collapsible",
  standalone: true,
  imports: [
    TextComponent,
    CollapseButtonComponent,
    SheetComponent,
    SheetTriggerDirective,
    SheetContentDirective,
    SheetHeaderComponent,
    SheetBodyComponent,
  ],
  templateUrl: "./table-of-contents-collapsible.component.html",
  styleUrl: "../table-of-contents.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: "tedi-table-of-contents-collapsible",
    "[attr.data-name]": "'table-of-contents-collapsible'",
  },
  providers: [
    {
      provide: TableOfContentsComponent,
      useExisting: forwardRef(() => TableOfContentsCollapsibleComponent),
    },
  ],
})
export class TableOfContentsCollapsibleComponent implements OnDestroy {
  /**
   * Heading shown on the bar and sheet. Defaults to the localised "Table of
   * contents" label.
   */
  readonly heading = input<string | null | undefined>(undefined);
  /** Id of the currently active item. */
  readonly activeId = input<string>();
  /**
   * Whether nested items are expanded by default. When `false`, a branch reveals
   * its sub-items only while it is on the active trail. Mirrors
   * `tedi-table-of-contents` so projected items resolve it via the shared root.
   * @default true
   */
  readonly defaultOpen = input<boolean>(true);
  /** Show auto-generated hierarchical numbers (`1.`, `2.`, `2.1`, …). */
  readonly numbered = input<boolean>(false);
  /**
   * Draws a divider under each item except the last — sub-items included — so the
   * sheet's list reads as a set of separated rows. Mirrors `tedi-table-of-contents`.
   * @default false
   */
  readonly divided = input<boolean>(false);
  /**
   * Pin the bar to the bottom of the viewport. Set `false` to render it inline,
   * e.g. at the bottom of a full-height layout.
   */
  readonly sticky = input<boolean>(true);
  /**
   * Hide the bar while the user scrolls down and reveal it when they scroll up,
   * keeping the reading area clear. Watches window scroll by default; set
   * `scrollContainer` to watch a scrollable element instead.
   * @default false
   */
  readonly hideOnScroll = input<boolean>(false);
  /**
   * Element whose scroll drives `hideOnScroll`. Defaults to the window; set it to
   * the scrollable container when the content scrolls inside a region rather than
   * the whole page.
   */
  readonly scrollContainer = input<HTMLElement>();
  /**
   * Accessible name for the sheet's navigation landmark. Defaults to the
   * visible title, which also names the sheet.
   */
  readonly ariaLabel = input<string>();

  /** Top-level items, read by items to compute their hierarchical numbers. */
  readonly items = contentChildren(
    forwardRef(() => TableOfContentsItemComponent),
  );

  private readonly translations = inject(TediTranslationService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly zone = inject(NgZone);

  private readonly bar = viewChild.required<ElementRef<HTMLElement>>("bar");
  protected readonly sheetNav = viewChild<ElementRef<HTMLElement>>("sheetNav");

  readonly open = signal(false);
  /** True while the sticky bar is hidden by a scroll-down gesture. */
  readonly barHidden = signal(false);

  private swipe?: {
    start: PointerEvent;
    listeners: AbortController;
    distance: number;
    travel: number;
    panel?: HTMLElement;
  };

  private lastScrollY = 0;
  private ticking = false;
  private scrollTarget?: HTMLElement | Window;
  private readonly onScroll = () => this.handleScroll();

  constructor() {
    effect((onCleanup) => {
      const open = this.open();
      if (!open) this.resetSwipe();

      const nav = this.sheetNav()?.nativeElement;
      const panel = nav?.closest<HTMLElement>(".tedi-table-of-contents__panel");
      const overlay = panel?.parentElement;
      if (!nav || !panel || !overlay) return;

      // The inline bar can move between opening and closing. Refresh the
      // clamp on press too, in case the viewport or list resized while open.
      const measure = () => this.updatePanelGeometry(panel, nav, overlay);
      const travel = measure();

      if (!open) return;

      panel.addEventListener("pointerdown", measure);
      onCleanup(() => panel.removeEventListener("pointerdown", measure));

      const swipe = this.swipe;
      if (!swipe || swipe.panel) return;

      swipe.travel = travel;
      swipe.panel = panel;
      this.updateSwipe();

      // The release click must land inside the overlay to avoid outside dismissal.
      if (this.bar().nativeElement.hasPointerCapture(swipe.start.pointerId)) {
        this.captureSwipe(panel);
      }
    });

    // Runs client-side only; drives the scroll-away behaviour for `hideOnScroll`.
    afterNextRender(() => {
      const target = this.scrollContainer() ?? window;
      this.scrollTarget = target;
      this.lastScrollY = this.currentScrollY();
      // Outside Angular so scroll events don't trigger change detection; the
      // `barHidden` signal updates the view on its own when it actually changes.
      this.zone.runOutsideAngular(() => {
        target.addEventListener("scroll", this.onScroll, {
          passive: true,
        });
      });
    });
  }

  private updatePanelGeometry(
    panel: HTMLElement,
    nav: HTMLElement,
    overlay: HTMLElement,
  ): number {
    const bar = this.bar().nativeElement.getBoundingClientRect();
    const bounds = overlay.getBoundingClientRect();
    const bottom = bounds.bottom - bar.bottom;
    const travel = Math.max(0, nav.getBoundingClientRect().height - bottom);

    panel.style.setProperty(
      "--tedi-table-of-contents-bar-left",
      bar.left - bounds.left + "px",
    );
    panel.style.setProperty(
      "--tedi-table-of-contents-bar-right",
      bounds.right - bar.right + "px",
    );
    panel.style.setProperty(
      "--tedi-table-of-contents-bar-bottom",
      bottom + "px",
    );
    panel.style.setProperty("--tedi-table-of-contents-travel", travel + "px");
    return travel;
  }

  private currentScrollY(): number {
    const el = this.scrollContainer();
    return el ? el.scrollTop : window.scrollY;
  }

  private readonly titleLabel = this.translations.track(
    "table-of-contents.title",
  );
  readonly openLabel = this.translations.track("open");
  readonly closeLabel = this.translations.track("close");

  readonly title = computed(() => this.heading() || this.titleLabel());
  /** Accessible name for the nav — the `ariaLabel` override or the title. */
  readonly navLabel = computed(() => this.ariaLabel() || this.title());

  protected onSwipeStart(event: PointerEvent): void {
    if (
      this.swipe ||
      !event.isPrimary ||
      event.button !== 0 ||
      event.ctrlKey ||
      (event.target instanceof Element && event.target.closest("button"))
    ) {
      return;
    }

    this.swipe = {
      start: event,
      listeners: new AbortController(),
      distance: 0,
      travel: 0,
    };
    this.captureSwipe(this.bar().nativeElement);
  }

  private captureSwipe(target: HTMLElement): void {
    if (!this.swipe) return;

    const { start, listeners } = this.swipe;
    const options = { signal: listeners.signal };

    target.setPointerCapture(start.pointerId);
    this.zone.runOutsideAngular(() => {
      target.addEventListener("pointermove", this.onSwipeMove, options);
      target.addEventListener("pointerup", this.onSwipeEnd, options);
      target.addEventListener("pointercancel", this.onSwipeEnd, options);
      target.addEventListener("lostpointercapture", this.onSwipeEnd, options);
    });
  }

  private readonly onSwipeMove = (event: PointerEvent): void => {
    const swipe = this.swipe;
    if (swipe?.start.pointerId !== event.pointerId) return;

    const up = swipe.start.clientY - event.clientY;

    if (!this.open()) {
      const sideways = Math.abs(event.clientX - swipe.start.clientX);
      if (Math.max(Math.abs(up), sideways) < dragStartThreshold(event)) return;
      if (up <= sideways) return this.resetSwipe();
      this.open.set(true);
    }

    swipe.distance = Math.max(0, up);
    this.updateSwipe();
  };

  private updateSwipe(): void {
    const swipe = this.swipe;
    if (!swipe?.panel) return;

    // A high inline bar may already be above the expanded header. Open on release.
    const progress =
      swipe.travel > 0 ? Math.min(1, swipe.distance / swipe.travel) : 0;

    swipe.panel.style.setProperty(
      "--tedi-table-of-contents-row",
      progress + "fr",
    );
    swipe.panel.style.setProperty(
      "--tedi-table-of-contents-remaining",
      String(1 - progress),
    );
    swipe.panel.setAttribute("data-swiping", "");
  }

  private readonly onSwipeEnd = (event: PointerEvent): void => {
    const swipe = this.swipe;
    if (swipe?.start.pointerId !== event.pointerId) return;

    if (
      event.type === "lostpointercapture" &&
      swipe.panel &&
      event.currentTarget !== swipe.panel
    ) {
      return;
    }

    const up = swipe.start.clientY - event.clientY;
    this.resetSwipe();

    if (
      event.type !== "pointerup" ||
      up <= DRAG_EXPAND_THRESHOLD ||
      up <= Math.abs(event.clientX - swipe.start.clientX)
    ) {
      this.close();
    }
  };

  private resetSwipe(): void {
    if (!this.swipe) return;
    const { panel, listeners, start } = this.swipe;

    this.swipe = undefined;
    listeners.abort();

    panel?.style.removeProperty("--tedi-table-of-contents-row");
    panel?.style.removeProperty("--tedi-table-of-contents-remaining");
    panel?.removeAttribute("data-swiping");

    const target = panel ?? this.bar().nativeElement;
    if (target.hasPointerCapture(start.pointerId)) {
      target.releasePointerCapture(start.pointerId);
    }
  }

  toggle(open: boolean): void {
    this.open.set(open);
  }

  close(): void {
    this.open.set(false);
  }

  ngOnDestroy(): void {
    this.resetSwipe();
    if (isPlatformBrowser(this.platformId)) {
      this.scrollTarget?.removeEventListener("scroll", this.onScroll);
    }
  }

  // Reveal on scroll up, hide on scroll down; always show near the top. Throttled
  // to one update per frame and ignores sub-pixel jitter.
  private handleScroll(): void {
    if (this.ticking) return;
    this.ticking = true;
    requestAnimationFrame(() => {
      this.ticking = false;
      const currentY = this.currentScrollY();
      if (!this.hideOnScroll()) {
        this.barHidden.set(false);
        this.lastScrollY = currentY;
        return;
      }
      const delta = currentY - this.lastScrollY;
      if (Math.abs(delta) < 4) return;
      this.barHidden.set(currentY > 8 && delta > 0);
      this.lastScrollY = currentY;
    });
  }

  onListClick(event: Event): void {
    if ((event.target as HTMLElement).closest("a, button")) {
      this.close();
    }
  }
}
