import {
  afterEveryRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  model,
  ViewEncapsulation,
  forwardRef,
  ElementRef,
  signal,
  ViewChild,
  viewChild,
} from "@angular/core";
import { ButtonComponent } from "../../buttons/button/button.component";
import { TediTranslationPipe } from "../../../services/translation/translation.pipe";
import { TediTranslationService } from "../../../services/translation/translation.service";
import { ComponentInputs } from "../../../types/inputs.type";
import { IconComponent } from "../../base/icon/icon.component";
import { TextComponent } from "../../base/text/text.component";
import { LabelComponent } from "../../content/label/label.component";
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";
import {
  controlDescribedBy,
  TEDI_DESCRIBABLE_CONTROL,
} from "../form-field/control-described-by";
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from "@angular/forms";

export type NumberFieldSize = "default" | "small";

@Component({
  selector: "tedi-number-field",
  standalone: true,
  templateUrl: "./number-field.component.html",
  styleUrl: "./number-field.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    LabelComponent,
    ButtonComponent,
    IconComponent,
    TextComponent,
    FeedbackTextComponent,
    TediTranslationPipe,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => NumberFieldComponent),
      multi: true,
    },
    {
      provide: TEDI_DESCRIBABLE_CONTROL,
      useExisting: forwardRef(() => NumberFieldComponent),
    },
  ],
})
export class NumberFieldComponent implements ControlValueAccessor {
  /**
   * The unique identifier for the input element that this label is associated with. This ID should match the input element's id attribute to ensure accessibility.
   */
  inputId = input.required<string>();
  /**
   * The text content of the label that describes the input field.
   */
  label = input<string>();
  /**
   * Value of the input field. Supports two-way binding, use with form controls.
   */
  value = model<number>(0);
  /**
   * Is input disabled?
   * @default false
   */
  disabled = input<boolean>(false);
  /**
   * Indicates whether the input field is required. If set to true, the required indicator will be displayed next to the label.
   * @default false
   */
  required = input<boolean>(false);
  /**
   * Minimum allowed value. Disables decrementing below this value and restricts manual input.
   */
  min = input<number>();
  /**
   * Maximum allowed value. Disables incrementing above this value and restricts manual input.
   */
  max = input<number>();
  /**
   * Step size for incrementing or decrementing the value.
   * @default 1
   */
  step = input<number>(1);
  /**
   * Size of the number field.
   * @default default
   */
  size = input<NumberFieldSize>("default");
  /**
   * Marks the field as invalid for validation purposes.
   * @default false
   */
  invalid = input<boolean>(false);
  /**
   * Text displayed after the input value, typically a unit.
   */
  suffix = input<string>();
  /**
   * FeedbackText component inputs.
   */
  feedbackText = input<ComponentInputs<FeedbackTextComponent>>();
  /**
   * Is input full width?
   * @default false
   */
  fullWidth = input(false);
  /**
   * Accessible label for the input, used when no visible `label` is provided
   * (e.g. when the field is embedded as a compact addon of another control).
   */
  ariaLabel = input<string>();

  @ViewChild("inputElement") inputRef!: ElementRef<HTMLInputElement>;

  private formDisabled = signal(false);
  private onChange: (value: number) => void = () => {};
  private onTouched: () => void = () => {};
  private translationService = inject(TediTranslationService);
  private readonly liveRegion =
    viewChild.required<ElementRef<HTMLElement>>("liveRegion");
  private announceTimer?: ReturnType<typeof setTimeout>;
  private clearTimer?: ReturnType<typeof setTimeout>;

  private readonly externalLabelId = signal<string | null>(null);

  protected readonly labelId = computed(() =>
    this.label() ? `${this.inputId()}-label` : this.externalLabelId(),
  );

  /** Without a label element the buttons are described by a hidden copy of `ariaLabel`. */
  protected readonly ariaLabelTextId = computed(() =>
    !this.labelId() && this.ariaLabel() ? `${this.inputId()}-name` : null,
  );

  protected readonly stepperDescriptionId = computed(
    () => this.labelId() ?? this.ariaLabelTextId(),
  );

  readonly isInvalid = computed(() => {
    const min = this.min();
    const max = this.max();

    return (
      this.invalid() ||
      Boolean(min !== undefined && this.value() < min) ||
      Boolean(max !== undefined && this.value() > max)
    );
  });

  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  readonly decrementDisabled = computed(() => {
    const min = this.min();

    return this.isDisabled() || (min !== undefined && this.value() <= min);
  });

  readonly incrementDisabled = computed(() => {
    const max = this.max();

    return this.isDisabled() || (max !== undefined && this.value() >= max);
  });

  readonly feedbackId = computed(() =>
    this.feedbackText() ? `${this.inputId()}-feedback` : null,
  );

  /** Host and external `aria-describedby` ids, then the feedback text id. */
  readonly describedBy = controlDescribedBy(() => this.feedbackId());

  constructor() {
    // Every render, not only on input changes: an external label can be added or re-identified later.
    afterEveryRender(() => {
      const label = this.label()
        ? undefined
        : this.inputRef.nativeElement.labels?.[0];
      if (label) label.id ||= `${this.inputId()}-label`;
      this.externalLabelId.set(label?.id ?? null);
    });

    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.announceTimer);
      clearTimeout(this.clearTimer);
    });
  }

  /** Links external description ids, such as an app's own error message, to the input. */
  setDescribedBy(ids: string[]): void {
    this.describedBy.set(ids);
  }

  writeValue(value?: number): void {
    this.value.set(value ? (isNaN(value) ? 0 : value) : 0);
  }

  registerOnChange(fn: (value: number) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.formDisabled.set(disabled);
  }

  focus(): void {
    this.inputRef.nativeElement.focus();
  }

  blur(): void {
    this.inputRef.nativeElement.blur();
    this.onTouched();
  }

  handleButtonClick(action: "decrement" | "increment") {
    // At the limit the button stays focusable (aria-disabled) so focus is not lost; ignore its clicks.
    if (
      action === "decrement"
        ? this.decrementDisabled()
        : this.incrementDisabled()
    ) {
      return;
    }
    const delta = action === "decrement" ? -1 : 1;
    const nextValue = this.value() + this.step() * delta;
    this.value.set(nextValue);
    this.onChange(nextValue);
    this.onTouched();
    this.announceValue(nextValue);
  }

  announceValue(value: number) {
    const region = this.liveRegion().nativeElement;
    const text = this.translationService.translate(
      "numberField.quantityUpdated",
      value,
      this.suffix(),
    );

    // JAWS + Firefox skips atomic regions and reads both values on a text change; a fresh node is a clean addition.
    clearTimeout(this.announceTimer);
    clearTimeout(this.clearTimer);
    region.replaceChildren();
    this.announceTimer = setTimeout(() => {
      const message = region.ownerDocument.createElement("span");
      message.textContent = text;
      region.append(message);
      // A stale value must not be found later when reading through the page.
      this.clearTimer = setTimeout(() => region.replaceChildren(), 5000);
    }, 100);
  }

  handleInputChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = isNaN(input.valueAsNumber) ? 0 : input.valueAsNumber;
    if (value !== this.value()) {
      this.value.set(value);
      this.onChange(value);
    }
  }

  handleBlur() {
    this.onTouched();
  }
}
