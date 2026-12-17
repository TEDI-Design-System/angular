import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  effect,
  forwardRef,
  inject,
  input,
  signal,
  ViewEncapsulation,
  booleanAttribute,
} from "@angular/core";
import { NgClass, NgTemplateOutlet } from "@angular/common";
import {
  IconColor,
  IconComponent,
  IconSize,
  IconType,
  IconVariant,
} from "../../base/icon/icon.component";
import { ClosingButtonComponent } from "../../buttons/closing-button/closing-button.component";
import { SeparatorComponent } from "../../helpers/separator/separator.component";
import { TediTranslationPipe } from "../../../services/translation/translation.pipe";
import { TEDI_INPUT_GROUP } from "../input-group/input-group.token";
import {
  FormFieldControl,
  TEDI_FORM_FIELD_CONTROL,
} from "./form-field-control";
import {
  FieldContext,
  InputSize,
  TEDI_FIELD_CONTEXT,
} from "./field-context.token";
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";
import { TEDI_DESCRIBABLE_CONTROL } from "./control-described-by";

export type { InputSize };
export type InputState = "valid" | "error" | "default";

export interface FormFieldIcon {
  name: string;
  size?: IconSize;
  color?: IconColor;
  type?: IconType;
  variant?: IconVariant;
}
type ValidationState = "invalid" | "valid" | "neutral";

let formFieldIdCounter = 0;

@Component({
  selector: "tedi-form-field",
  standalone: true,
  templateUrl: "./form-field.component.html",
  styleUrl: "./form-field.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NgClass,
    NgTemplateOutlet,
    IconComponent,
    ClosingButtonComponent,
    SeparatorComponent,
    TediTranslationPipe,
  ],
  providers: [
    {
      provide: TEDI_FIELD_CONTEXT,
      useExisting: forwardRef(() => FormFieldComponent),
    },
    {
      provide: TEDI_DESCRIBABLE_CONTROL,
      useExisting: forwardRef(() => FormFieldComponent),
    },
  ],
  host: {
    "[class]": "hostClasses()",
  },
})
export class FormFieldComponent implements FieldContext {
  /**
   * Size of the whole field — the label, the control and the box row scale
   * together. A control's own `size` input overrides it.
   * @default "default"
   */
  size = input<InputSize>("default");
  /**
   * Icon name, or a configuration object, shown at the end of the field.
   */
  icon = input<string | FormFieldIcon | undefined>();
  /**
   * Whether the field shows a clear button once the control holds a value. The
   * single source of truth for every control inside it — date and time fields
   * read it too instead of declaring their own input.
   * @default true
   */
  clearable = input(true, { transform: booleanAttribute });
  /**
   * Show the clear button only while the filled field is hovered or focused.
   * Requires `clearable`.
   * @default false
   */
  showClearOnInteraction = input<boolean>(false);
  /**
   * Custom CSS classes for the field box.
   *
   * @deprecated Style the control directly — it owns its own surface now.
   */
  inputClass = input<string | null>(null);
  /**
   * Maximum number of characters the control should hold. When set, a live
   * character counter (`current/limit`) is shown in the feedback row and the
   * field enters an error state once the limit is exceeded.
   */
  characterLimit = input<number | undefined>();
  /**
   * Sets the validation state when the message is shown outside the field. Link external message
   * to the input with `aria-describedby`.
   * @default "default"
   */
  state = input<InputState>("default");

  readonly control = contentChild<FormFieldControl>(TEDI_FORM_FIELD_CONTROL, {
    descendants: true,
  });

  /** Receives the ids instead when the control is not a form-field control, such as a select. */
  private readonly describableControl = contentChild(TEDI_DESCRIBABLE_CONTROL, {
    descendants: true,
  });

  readonly feedback = contentChild(FeedbackTextComponent, {
    descendants: true,
  });

  private readonly inputGroup = inject(TEDI_INPUT_GROUP, { optional: true });
  private readonly id = `tedi-form-field-${formFieldIdCounter++}`;

  constructor() {
    effect(() =>
      (this.control() ?? this.describableControl())?.setDescribedBy?.(
        this.describedByIds(),
      ),
    );
  }

  /**
   * Inline additions have to render inside the border, next to the control, so
   * they need a row that carries the surface. Without them the control paints
   * itself and no box is rendered at all.
   */
  readonly hasBox = computed(() => !!this.icon() || this.renderClearButton());

  /**
   * Whether the field renders its own clear button. Controls that render one
   * themselves opt out, so `clearable` drives them without producing two, and
   * a control that cannot be reset, or never takes one, gets none.
   */
  readonly renderClearButton = computed(() => {
    const control = this.control();
    return (
      this.clearable() &&
      !control?.ownsClearButton &&
      control?.clearButton !== false &&
      !!control?.reset
    );
  });

  readonly ownsSurface = computed(() => this.hasBox());

  readonly controlScrollbarWidth = computed(
    () => `${this.control()?.scrollbarWidth?.() ?? 0}px`,
  );

  readonly disabled = computed(() => this.inputGroup?.disabled() ?? false);

  readonly invalid = computed(
    () =>
      this.state() === "error" ||
      this.feedback()?.type() === "error" ||
      this.characterCountExceeded() ||
      (this.inputGroup?.invalid() ?? false),
  );

  readonly valid = computed(() => this.validationState() === "valid");

  readonly characterCount = computed(() => {
    const control = this.control();
    if (!control) return 0;

    return (
      control.characterCount?.() ?? control.value()?.toString().length ?? 0
    );
  });

  readonly characterCountExceeded = computed(() => {
    const limit = this.characterLimit();
    return limit != null && this.characterCount() > limit;
  });

  readonly characterCountId = computed<string | null>(() =>
    this.characterLimit() != null ? `${this.id}-character-count` : null,
  );

  private readonly externalDescribedBy = signal<string[]>([]);

  /** Ids linked to the control: external ones, then the feedback text and the counter. */
  readonly describedByIds = computed(() => {
    const ids = [
      ...this.externalDescribedBy(),
      this.feedback()?.elementId(),
      this.characterCountId(),
    ];
    return [...new Set(ids.filter((id): id is string => !!id))];
  });

  /** Links external description ids to the control, ahead of the field's own feedback text. */
  setDescribedBy(ids: string[]): void {
    this.externalDescribedBy.set(ids);
  }

  readonly validationState = computed<ValidationState>(() => {
    const feedbackType = this.feedback()?.type();

    if (
      this.state() === "error" ||
      (this.control()?.invalid() ?? false) ||
      feedbackType === "error" ||
      this.characterCountExceeded()
    )
      return "invalid";
    if (this.state() === "valid" || feedbackType === "valid") return "valid";

    return "neutral";
  });

  readonly isDisabled = computed(
    () => (this.control()?.disabled() ?? false) || this.disabled(),
  );

  readonly boxClasses = computed(() => {
    const customClass = this.inputClass();

    return {
      "tedi-form-field__box": true,
      "tedi-field-surface": true,
      "tedi-field-surface--invalid": this.validationState() === "invalid",
      "tedi-field-surface--valid": this.validationState() === "valid",
      "tedi-field-surface--disabled": this.isDisabled(),
      ...(customClass ? { [customClass]: true } : {}),
    };
  });

  readonly resolvedIcon = computed<FormFieldIcon | undefined>(() => {
    const icon = this.icon();
    if (!icon) return undefined;

    return typeof icon === "string" ? { name: icon } : icon;
  });

  readonly iconSize = computed<IconSize>(() => {
    const size = this.size();
    if (size === "small") return 16;
    if (size === "large") return 24;
    return 18;
  });

  readonly showClearButton = computed(
    () =>
      this.renderClearButton() &&
      !this.isDisabled() &&
      !!this.control()?.value() &&
      !this.control()?.readOnly?.(),
  );

  /**
   * Focus goes back to the control: the button hides once the value is gone, so
   * it would otherwise drop to the page.
   */
  clear() {
    const control = this.control();
    control?.reset?.();
    control?.focus?.();
  }

  /**
   * The box padding and the layout wrappers around the control are outside its
   * hit area, so clicking there would leave the field unfocused.
   */
  handleBoxMouseDown(event: MouseEvent) {
    if (this.isDisabled()) return;

    const target = event.target as HTMLElement | null;
    if (target?.closest("button, input, textarea, select, a")) return;

    // Keep the browser from moving focus off the control we are about to focus.
    event.preventDefault();
    this.control()?.focus?.();
  }

  readonly hostClasses = computed(() => {
    return {
      "tedi-form-field": true,
      "tedi-form-field--valid": this.validationState() === "valid",
      "tedi-form-field--invalid": this.validationState() === "invalid",
      "tedi-form-field--disabled": this.isDisabled(),
      "tedi-form-field--clear-on-interaction":
        this.showClearOnInteraction() && this.showClearButton(),
      "tedi-form-field--small": this.size() === "small",
      "tedi-form-field--large": this.size() === "large",
    };
  });
}
