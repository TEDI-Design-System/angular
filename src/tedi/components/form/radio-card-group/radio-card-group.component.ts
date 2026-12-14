import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  forwardRef,
  inject,
  input,
  ViewEncapsulation,
} from "@angular/core";
import { TextComponent } from "../../base/text/text.component";
import {
  breakpointInput,
  BreakpointInput,
  BreakpointService,
} from "../../../services/breakpoint/breakpoint.service";
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";
import {
  controlDescribedBy,
  TEDI_DESCRIBABLE_CONTROL,
} from "../form-field/control-described-by";
import { RadioGroupComponent } from "../radio-group/radio-group.component";

export type RadioCardGroupDirection = "horizontal" | "vertical";

let nextCardGroupId = 0;

@Component({
  standalone: true,
  imports: [TextComponent],
  selector: "tedi-radio-card-group",
  templateUrl: "./radio-card-group.component.html",
  styleUrl: "./radio-card-group.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: TEDI_DESCRIBABLE_CONTROL,
      useExisting: forwardRef(() => RadioCardGroupComponent),
    },
  ],
  host: {
    class: "tedi-radio-card-group",
    "[class.tedi-radio-card-group--grouped]": "grouped()",
    "[class.tedi-radio-card-group--vertical]": "isVertical()",
    "[attr.role]": "radioGroup ? null : 'radiogroup'",
    "[attr.aria-labelledby]": "ariaLabelledbyAttribute()",
    "[attr.aria-label]": "ariaLabelAttribute()",
    "[attr.aria-describedby]": "ariaDescribedby()",
  },
})
export class RadioCardGroupComponent {
  /**
   * Renders children in a button-group style layout with shared borders and
   * no gap. Child `tedi-radio-card` instances automatically inherit this and
   * do not need their own `grouped` input.
   * @default false
   */
  readonly grouped = input<boolean>(false);

  /**
   * Gives primary cards a border in the unselected state. Child
   * `tedi-radio-card` instances inherit this. Has no effect on grouped cards,
   * which always have a border.
   * @default false
   */
  readonly bordered = input<boolean>(false);

  /**
   * Lays the cards out in a row or a column; accepts a breakpoint object such
   * as `{ xs: 'vertical', md: 'horizontal' }`.
   * @default horizontal
   */
  readonly direction = input(
    { xs: "horizontal" as RadioCardGroupDirection },
    {
      transform: (v: BreakpointInput<RadioCardGroupDirection>) =>
        breakpointInput(v),
    },
  );

  /** Label text displayed above the cards. */
  readonly label = input<string>();

  /**
   * Accessible name for the group. Use when no visible `label` is rendered.
   * Ignored when `label` or `ariaLabelledby` is provided.
   */
  readonly ariaLabel = input<string>();

  /**
   * ID of an external element that labels the group. Ignored when `label` is
   * provided.
   */
  readonly ariaLabelledby = input<string>();

  private readonly breakpointService = inject(BreakpointService);
  /** An enclosing radio group already is the radiogroup and names it. */
  protected readonly radioGroup = inject(RadioGroupComponent, {
    optional: true,
  });
  private readonly feedbackTexts = contentChildren(FeedbackTextComponent);
  protected readonly labelId = `tedi-radio-card-group-${++nextCardGroupId}-label`;

  /** Host and external `aria-describedby` ids. */
  readonly describedBy = controlDescribedBy();

  /** Links external description ids, such as an app's own error message, to the group. */
  setDescribedBy(ids: string[]): void {
    this.describedBy.set(ids);
  }

  readonly isVertical = computed(
    () =>
      this.breakpointService.resolveBreakpointInput(this.direction()) ===
      "vertical",
  );

  protected readonly ariaLabelledbyAttribute = computed<string | null>(() => {
    if (this.radioGroup) return null;
    if (this.label()) return this.labelId;
    return this.ariaLabelledby() ?? null;
  });

  protected readonly ariaLabelAttribute = computed<string | null>(() => {
    if (this.radioGroup || this.label() || this.ariaLabelledby()) return null;
    return this.ariaLabel() ?? null;
  });

  /** External ids take precedence over the projected feedback text. */
  protected readonly ariaDescribedby = computed(() => {
    if (this.radioGroup) return null;
    return (
      this.describedBy.attribute() ??
      (this.feedbackTexts()
        .map((feedback) => feedback.elementId())
        .join(" ") ||
        null)
    );
  });
}
