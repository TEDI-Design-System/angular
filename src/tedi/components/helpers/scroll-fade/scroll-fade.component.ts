import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  ViewEncapsulation,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from "@angular/core";
import { CdkScrollable } from "@angular/cdk/scrolling";
import { TediTranslationService } from "../../../services";

export type ScrollFadeSize = 0 | 10 | 20;
export type ScrollFadePosition = "top" | "bottom" | "both";
export type ScrollFadeScrollbar = "default" | "custom";

@Component({
  standalone: true,
  selector: "tedi-scroll-fade",
  imports: [CdkScrollable],
  templateUrl: "./scroll-fade.component.html",
  styleUrl: "./scroll-fade.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[class]": "classes()",
  },
})
export class ScrollFadeComponent implements AfterViewInit, OnDestroy {
  /** Size of the fade gradient in percentages. */
  readonly fadeSize = input<ScrollFadeSize>(20);

  /** Which edges show the fade. */
  readonly fadePosition = input<ScrollFadePosition>("both");

  /** Scrollbar style. */
  readonly scrollBar = input<ScrollFadeScrollbar>("custom");

  /** Accessible label for the scrollable region. Falls back to a translated default. */
  readonly ariaLabel = input<string>();

  /** Emitted once each time the top edge is reached, including on init when content starts there. */
  readonly scrolledToTop = output<void>();

  /** Emitted once each time the bottom edge is reached, including on init when content fits without scrolling. */
  readonly scrolledToBottom = output<void>();

  private readonly translationService = inject(TediTranslationService);

  private readonly innerRef =
    viewChild.required<ElementRef<HTMLDivElement>>("inner");
  private readonly contentRef =
    viewChild.required<ElementRef<HTMLDivElement>>("content");
  private resizeObserver: ResizeObserver | null = null;
  private wasAtTop = false;
  private wasAtBottom = false;

  readonly _defaultLabel = this.translationService.track("scroll-fade.label");

  private readonly fade = signal({ top: false, bottom: false });

  readonly classes = computed(() => {
    const classList = ["tedi-scroll-fade"];
    const { top, bottom } = this.fade();
    const pos = this.fadePosition();
    const size = this.fadeSize();

    if (top && (pos === "both" || pos === "top")) {
      classList.push(`tedi-scroll-fade--top-${size}`);
    }

    if (bottom && (pos === "both" || pos === "bottom")) {
      classList.push(`tedi-scroll-fade--bottom-${size}`);
    }

    return classList.join(" ");
  });

  readonly innerClasses = computed(() => {
    const classList = ["tedi-scroll-fade__inner"];

    if (this.scrollBar() === "custom") {
      classList.push("tedi-scroll-fade__inner--custom-scroll");
    }

    return classList.join(" ");
  });

  onScroll(): void {
    const el = this.innerRef().nativeElement;
    this.updateFade(el.scrollTop, el.scrollHeight, el.clientHeight);
  }

  ngAfterViewInit(): void {
    const el = this.innerRef().nativeElement;
    this.updateFade(el.scrollTop, el.scrollHeight, el.clientHeight);

    if (typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(() => {
        this.updateFade(el.scrollTop, el.scrollHeight, el.clientHeight);
      });
      this.resizeObserver.observe(el);
      // The scroller keeps its size when content is added inside a capped
      // max-height, so the content wrapper is observed to catch those changes.
      this.resizeObserver.observe(this.contentRef().nativeElement);
    }
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
  }

  private updateFade(
    scrollTop: number,
    scrollHeight: number,
    clientHeight: number,
  ): void {
    // 1px tolerance on both edges: zoomed or high-DPI screens can stop a
    // fraction of a pixel away from the edge. Both checks are one-sided so
    // rubber-band overscroll past an edge (WebKit) still counts as that edge.
    const atTop = scrollTop <= 1;
    const atBottom = scrollHeight - scrollTop - clientHeight <= 1;

    // Emit only when an edge is reached, not on every scroll or resize while
    // already there.
    if (atTop && !this.wasAtTop) {
      this.scrolledToTop.emit();
    }

    if (atBottom && !this.wasAtBottom) {
      this.scrolledToBottom.emit();
    }

    this.wasAtTop = atTop;
    this.wasAtBottom = atBottom;
    this.fade.set({ top: !atTop, bottom: !atBottom });
  }
}
