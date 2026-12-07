import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  OnDestroy,
  signal,
  ViewEncapsulation,
} from "@angular/core";

let feedbackTextIdCounter = 0;

const LIVE_REGION_DELAY = 100;

export type FeedbackTextType = "hint" | "valid" | "error";
export type FeedbackTextPosition = "left" | "right";

@Component({
  selector: "tedi-feedback-text",
  standalone: true,
  templateUrl: "./feedback-text.component.html",
  styleUrl: "./feedback-text.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    "[class]": "classes()",
    "[attr.id]": "elementId()",
  },
})
export class FeedbackTextComponent implements OnDestroy {
  /**
   * Id of the element. Generated when not set, so a container can reference this
   * text from a control's `aria-describedby`.
   */
  readonly id = input<string | null | undefined>();

  private readonly fallbackId = `tedi-feedback-text-${feedbackTextIdCounter++}`;

  readonly elementId = computed(() => this.id() ?? this.fallbackId);

  /**
   * Helper text
   */
  text = input.required<string>();
  /**
   * Type of form-helper.
   * @default hint
   */
  type = input<FeedbackTextType | undefined>("hint");
  /**
   * Position of the helper.
   * @default left
   */
  position = input<FeedbackTextPosition | undefined>("left");

  // Callers forwarding optional values can pass undefined; keep the defaults
  private readonly resolvedType = computed(() => this.type() ?? "hint");
  private readonly resolvedPosition = computed(() => this.position() ?? "left");

  // A live region only announces changes made after screen readers have seen it,
  // so the first error or valid text of a new instance moves into it after a delay
  private readonly rendered = signal(false);
  private renderedTimeout?: ReturnType<typeof setTimeout>;

  readonly announced = computed(
    () =>
      this.rendered() &&
      (this.resolvedType() === "error" || this.resolvedType() === "valid"),
  );

  constructor() {
    afterNextRender(() => {
      this.renderedTimeout = setTimeout(
        () => this.rendered.set(true),
        LIVE_REGION_DELAY,
      );
    });
  }

  ngOnDestroy(): void {
    clearTimeout(this.renderedTimeout);
  }

  classes = computed(() => {
    return `tedi-feedback-text tedi-feedback-text--${this.resolvedType()} tedi-feedback-text--${this.resolvedPosition()}`;
  });
}
