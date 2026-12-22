import {
  ChangeDetectionStrategy,
  Component,
  contentChild,
  effect,
  inject,
  input,
  Renderer2,
  ViewEncapsulation,
} from "@angular/core";
import { CheckboxComponent } from "../checkbox/checkbox.component";
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";

let nextCardId = 0;

export type CheckboxCardVariant = "primary" | "secondary";

@Component({
  standalone: true,
  selector: "label[tedi-checkbox-card]",
  templateUrl: "./checkbox-card.component.html",
  styleUrl: "./checkbox-card.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: "tedi-checkbox-card",
    "[class.tedi-checkbox-card--primary]": "variant() === 'primary'",
    "[class.tedi-checkbox-card--secondary]": "variant() === 'secondary'",
    "[class.tedi-checkbox-card--hide-indicator]": "!showIndicator()",
  },
})
export class CheckboxCardComponent {
  /**
   * Visual variant of the card.
   * @default primary
   */
  readonly variant = input<CheckboxCardVariant>("primary");

  /**
   * Show the checkbox indicator.
   * When false, the checkbox is visually hidden but stays functional.
   * @default true
   */
  readonly showIndicator = input<boolean>(true);

  protected readonly contentId = `tedi-checkbox-card-${++nextCardId}-content`;
  private readonly renderer = inject(Renderer2);
  private readonly checkbox = contentChild(CheckboxComponent);
  private readonly feedbackText = contentChild(FeedbackTextComponent);

  /** What the consumer set on the input, read before the card adds to it. */
  private original?: { labelledby: string | null; describedby: string | null };

  constructor() {
    // The card is a label, so its helper text would be read as part of the checkbox's name.
    effect(() => {
      const input = this.checkbox()?.hostElement;

      if (!input) return;

      const feedbackId = this.feedbackText()?.elementId();

      this.original ??= {
        labelledby: input.getAttribute("aria-labelledby"),
        describedby: input.getAttribute("aria-describedby"),
      };

      const { labelledby, describedby } = this.original;
      const hasOwnName =
        labelledby !== null || input.hasAttribute("aria-label");

      this.setAttribute(
        input,
        "aria-labelledby",
        feedbackId && !hasOwnName ? this.contentId : labelledby,
      );
      this.setAttribute(
        input,
        "aria-describedby",
        [describedby, feedbackId].filter(Boolean).join(" ") || null,
      );
    });
  }

  private setAttribute(
    element: HTMLElement,
    name: string,
    value: string | null,
  ): void {
    if (value === null) {
      this.renderer.removeAttribute(element, name);
    } else {
      this.renderer.setAttribute(element, name, value);
    }
  }
}
