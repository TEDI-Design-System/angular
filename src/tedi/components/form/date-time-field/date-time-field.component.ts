import {
  afterNextRender,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DoCheck,
  effect,
  ElementRef,
  forwardRef,
  inject,
  Injector,
  input,
  linkedSignal,
  model,
  OnInit,
  output,
  signal,
  untracked,
  viewChild,
  ViewEncapsulation,
} from "@angular/core";
import { TediTranslationService } from "../../../services/translation/translation.service";
import { ConnectedPosition, OverlayModule } from "@angular/cdk/overlay";
import { FloatingOverlayDirective } from "../../overlay/floating-overlay/floating-overlay.directive";
import { A11yModule, LiveAnnouncer } from "@angular/cdk/a11y";
import { NgTemplateOutlet } from "@angular/common";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from "@angular/forms";
import { DateInputComponent } from "../date-field/date-input/date-input.component";
import { CalendarComponent } from "../../content/calendar/calendar.component";
import { CalendarView } from "../../content/calendar/types";
import { TimePickerComponent } from "../time-picker/time-picker.component";
import { TimeFieldComponent } from "../time-field/time-field.component";
import { FormFieldComponent } from "../form-field/form-field.component";
import { FeedbackTextComponent } from "../feedback-text/feedback-text.component";
import { ButtonComponent } from "../../buttons/button/button.component";
import { IconComponent } from "../../base/icon/icon.component";
import {
  FormFieldControl,
  TEDI_FORM_FIELD_CONTROL,
} from "../form-field/form-field-control";
import {
  FieldContext,
  InputSize,
  TEDI_FIELD_CONTEXT,
} from "../form-field/field-context.token";
import { deriveControlState } from "../form-field/derive-control-state";
import {
  controlDescribedBy,
  TEDI_DESCRIBABLE_CONTROL,
} from "../form-field/control-described-by";
import { LabelComponent } from "../../content/label/label.component";
import { EmptyStateComponent } from "../../content/empty-state/empty-state.component";
import { overlayMaxHeight } from "../../../utils/overlay.util";
import {
  breakpointInput,
  BreakpointInput,
  BreakpointObject,
  BreakpointService,
} from "../../../services/breakpoint/breakpoint.service";
import {
  formatLocaleDate,
  formatLocaleDateHint,
  nativeDateBounds,
  parseLocaleDate,
  startOfMonth,
  toNativeDate,
} from "../../../utils/date.util";
import { Matcher } from "../../../utils/matchers.util";
import { ModalService } from "../../overlay/modal/modal.service";
import { ModalRef } from "../../overlay/modal/modal-ref";
import { ModalFullscreen } from "../../overlay/modal/modal.types";
import { TediTranslationPipe } from "../../../services/translation/translation.pipe";
import {
  applyRangeTime,
  BorrowedDates,
  combineCalendarSelection,
  combineDateTime,
  DateTimeDraft,
  DateTimeFieldAvailableTimes,
  DateTimeRange,
  DayAvailabilityInput,
  DayConstraints,
  endMinTime,
  formatRangeEnd,
  getTimeOf,
  emittableValue,
  isDaySelectable,
  isTimeOffered,
  MonthPredicate,
  pad,
  PendingTimes,
  RangeEnd,
  RangeParts,
  resolveAvailableTimes,
  confirmedSlot,
  reclickedSlot,
  focusTimeStepFallback,
  sameValue,
  shortDateFormatter,
  SlotPickSource,
  timeOf,
  toCalendarValue,
  toDraft,
  toRangeParts,
  toSingle,
  YearPredicate,
} from "./date-time-field.util";
import {
  DateTimeFieldModalComponent,
  DateTimeFieldModalData,
} from "./date-time-field-modal/date-time-field-modal.component";
import { DateTimeFieldRangeSwitchComponent } from "./date-time-field-range-switch/date-time-field-range-switch.component";

export type {
  DateTimeFieldAvailableTimes,
  DateTimeRange,
  DayAvailabilityInput,
  MonthPredicate,
  YearPredicate,
} from "./date-time-field.util";
export type DateTimeFieldValue = Date | DateTimeRange | null;
export type DateTimeFieldMode = "single" | "range";
export type DateTimeFieldLayout = "side-by-side" | "multi-step";
export type DateTimeFieldStep = "date" | "time";
export type DateTimeFieldTimeGridVariant = "button" | "radio";
export type DateTimeFieldRangeTimeLayout = "stacked" | "button-group";
export type DateTimeFieldUseNativePicker = boolean | "sm" | "md" | "lg" | "xl";
export type DateTimeFieldModalInput = boolean | "sm" | "md" | "lg" | "xl";
export type DateTimeFieldSize = "default" | "small";
export type DateTimeFieldFormatter = (value: DateTimeFieldValue) => string;

@Component({
  selector: "tedi-date-time-field",
  standalone: true,
  templateUrl: "./date-time-field.component.html",
  styleUrl: "./date-time-field.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    DateInputComponent,
    CalendarComponent,
    TimePickerComponent,
    TimeFieldComponent,
    FormFieldComponent,
    FeedbackTextComponent,
    ButtonComponent,
    IconComponent,
    LabelComponent,
    EmptyStateComponent,
    DateTimeFieldRangeSwitchComponent,
    NgTemplateOutlet,
    OverlayModule,
    FloatingOverlayDirective,
    A11yModule,
    TediTranslationPipe,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DateTimeFieldComponent),
      multi: true,
    },
    {
      provide: TEDI_FORM_FIELD_CONTROL,
      useExisting: forwardRef(() => DateTimeFieldComponent),
    },
    {
      provide: TEDI_DESCRIBABLE_CONTROL,
      useExisting: forwardRef(() => DateTimeFieldComponent),
    },
    {
      provide: TEDI_FIELD_CONTEXT,
      useFactory: (field: DateTimeFieldComponent) => field.childContext,
      deps: [forwardRef(() => DateTimeFieldComponent)],
    },
  ],
  host: {
    class: "tedi-date-time-field",
    "(pointerdown)": "pressingField = true",
    "(click)": "pressingField = false",
    "(pointercancel)": "pressingField = false",
    "[class.tedi-field-surface]": "paintsSurface()",
    "[class.tedi-field-surface--invalid]": "paintsSurface() && invalid()",
    "[class.tedi-field-surface--valid]": "paintsSurface() && valid()",
    "[class.tedi-field-surface--disabled]": "paintsSurface() && disabled()",
    "[class.tedi-date-time-field--small]": "resolvedSize() === 'small'",
    "[class.tedi-date-time-field--large]": "resolvedSize() === 'large'",
  },
})
export class DateTimeFieldComponent
  implements
    OnInit,
    DoCheck,
    ControlValueAccessor,
    FormFieldControl<DateTimeFieldValue>
{
  private readonly fieldContext = inject(TEDI_FIELD_CONTEXT, {
    optional: true,
    skipSelf: true,
  });
  private readonly breakpointService = inject(BreakpointService);
  private readonly modalService = inject(ModalService);
  private readonly hostEl = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private readonly liveAnnouncer = inject(LiveAnnouncer);
  private readonly translationService = inject(TediTranslationService);
  private readonly derived = deriveControlState();
  /** Id of the text input, for the label's `for`. */
  readonly inputId = input.required<string>();
  /** A `Date` in `single` mode; in `range`, `{ from, to }` with `to` `null` until the end has a time. */
  readonly value = model<DateTimeFieldValue>(null);
  /**
   * Picks one date and time (`single`) or a `{ from, to }` pair (`range`).
   * @default single
   */
  readonly mode = input<DateTimeFieldMode>("single");
  /**
   * Calendar and time picker together (`side-by-side`) or date first, then a time step (`multi-step`); accepts breakpoint values.
   * @default { xs: "side-by-side" }
   */
  readonly layout = input(
    { xs: "side-by-side" as DateTimeFieldLayout },
    {
      transform: (v: BreakpointInput<DateTimeFieldLayout>) =>
        breakpointInput(v),
    },
  );
  /**
   * Placeholder rendered in the input when there is no value.
   * @default ""
   */
  readonly placeholder = input<string>("");
  /** `name` attribute of the text input, for native form submission. */
  readonly name = input<string>();
  /** `HH:mm` slots, or a `(date) => string[]` per day, shown as a grid instead of the wheel; `[]` offers no times. */
  readonly availableTimes = input<DateTimeFieldAvailableTimes>(undefined);
  /** Slot grid style when `availableTimes` is set; unset, `button` in `side-by-side` and `radio` in `multi-step`. */
  readonly timeGridVariant = input<DateTimeFieldTimeGridVariant | undefined>(
    undefined,
  );
  /** Native `type="time"` input instead of the wheel, accepting breakpoint values; unset, native below `md` in `side-by-side`. */
  readonly useNativeTimePicker = input<BreakpointInput<boolean> | undefined>(
    undefined,
  );
  /**
   * Minute interval of the wheel and the native inputs' `step`; ignored with `availableTimes`.
   * @default 1
   */
  readonly minuteStep = input<number>(1);
  /** Maximum slot grid columns; unset, 9 for two-month `button-group` slots and 4 otherwise. */
  readonly slotColumns = input<number | undefined>(undefined);
  /**
   * Range time pickers stacked, or one at a time behind start/end tabs (`button-group`, needs `availableTimes`).
   * @default stacked
   */
  readonly rangeTimeLayout = input<DateTimeFieldRangeTimeLayout>("stacked");
  /**
   * With `rangeTimeLayout="button-group"`, clicking a start slot switches to the end time once
   * an end date is set.
   * @default true
   */
  readonly rangeTimeAutoSwitch = input(true, { transform: booleanAttribute });
  /**
   * With `layout="multi-step"`, moves on to the time step once the date, or the whole range, is
   * picked.
   * @default false
   */
  readonly autoAdvanceToTime = input(false, { transform: booleanAttribute });
  /** Heading of the single-mode time picker; unset, the translated default. */
  readonly timeHeading = input<string | undefined>(undefined);
  /** Label of the multi-step calendar's select-time button; unset, the translated default. */
  readonly selectTimeLabel = input<string | undefined>(undefined);
  /** Label of the multi-step time step's Back button; unset, the translated default. */
  readonly backLabel = input<string | undefined>(undefined);
  /** Days to disable: a `Date`, `{ before }`, `{ after }`, `{ from, to? }`, `{ dayOfWeek }` or `(date) => boolean`, or an array of them. */
  readonly disabledMatchers = input<Matcher | Matcher[] | undefined>(undefined);
  /**
   * Disables the text input, the picker button and the picker.
   * @default false
   */
  readonly inputDisabled = input(false, { transform: booleanAttribute });
  /**
   * Blocks typing but leaves the picker usable; always on in `range` mode.
   * @default false
   */
  readonly readOnly = input(false, { transform: booleanAttribute });
  /**
   * Marks the input as required.
   * @default false
   */
  readonly required = input(false, { transform: booleanAttribute });
  /** Field size; unset, it follows the wrapping `tedi-form-field`. */
  readonly size = input<DateTimeFieldSize | undefined>();
  /** Shows the clear button once the field has a value; unset, it follows the wrapping `tedi-form-field`. */
  readonly clearable = input<boolean | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v == null ? undefined : booleanAttribute(v)),
  });
  /**
   * Forces the error state on.
   * @default false
   */
  /* eslint-disable @angular-eslint/no-input-rename */
  readonly invalidInput = input(false, {
    alias: "invalid",
    transform: booleanAttribute,
  });
  /* eslint-enable @angular-eslint/no-input-rename */
  /** Disables all dates before this date (inclusive boundary stays enabled). */
  readonly minDate = input<Date | undefined>(undefined);
  /** Disables all dates after this date (inclusive boundary stays enabled). */
  readonly maxDate = input<Date | undefined>(undefined);
  /**
   * Disables all dates before today.
   * @default false
   */
  readonly disablePast = input(false, { transform: booleanAttribute });
  /**
   * Disables all dates after today.
   * @default false
   */
  readonly disableFuture = input(false, { transform: booleanAttribute });
  /** Predicate `(month) => boolean` returning `true` to disable a whole month. */
  readonly shouldDisableMonth = input<MonthPredicate | undefined>(undefined);
  /** Predicate `(year) => boolean` returning `true` to disable a whole year. */
  readonly shouldDisableYear = input<YearPredicate | undefined>(undefined);
  /** Whitelist of selectable days — a `Date[]` or `(date) => boolean`. Every other day is disabled. */
  readonly availableDays = input<DayAvailabilityInput>(undefined);
  /** Blacklist of unavailable days — a `Date[]` or `(date) => boolean`. Takes precedence over `availableDays`. */
  readonly unavailableDays = input<DayAvailabilityInput>(undefined);
  /**
   * Lowest level the user can commit to in the calendar.
   * @default days
   */
  readonly selectionLevel = input<CalendarView>("days");
  /** Earliest year in the calendar's year grid and dropdown; unset, 100 years back. */
  readonly minYear = input<number | null>(null);
  /** Latest year in the calendar's year grid and dropdown; unset, 20 years ahead. */
  readonly maxYear = input<number | null>(null);
  /**
   * How the calendar header exposes month/year picking.
   * @default dropdown
   */
  readonly monthYearSelectType = input<"dropdown" | "grid">("dropdown");
  /** Month the calendar opens on when there is no value. */
  readonly initialMonth = input<Date | undefined>(undefined);
  /**
   * BCP-47 locale for the calendar and the default date/time formatting.
   * @default et-EE
   */
  readonly localeCode = input<string>("et-EE");
  /**
   * Render the trailing/leading days from the adjacent month in the calendar grid.
   * @default true
   */
  readonly showOutsideDays = input(true, { transform: booleanAttribute });
  /**
   * Renders an ISO week-number column in the day grid.
   * @default false
   */
  readonly showWeekNumbers = input(false, { transform: booleanAttribute });
  /**
   * Months shown in `range` mode; accepts breakpoint values.
   * @default { xs: 1, md: 2 }
   */
  readonly numberOfMonths = input(
    { xs: 1, md: 2 },
    { transform: (v: BreakpointInput<number>) => breakpointInput(v) },
  );
  /**
   * Native `datetime-local` picker in `single` mode: `true` always, `false` never, breakpoint name → below it.
   * @default false
   */
  readonly useNativePicker = input<DateTimeFieldUseNativePicker>(false);
  /**
   * Open the picker in a modal: `true` always, `false` never, breakpoint name → modal below it.
   * @default false
   */
  readonly modal = input<DateTimeFieldModalInput>(false);
  /**
   * Make the modal fullscreen: `true` always, `false` never, breakpoint name → fullscreen below it.
   * @default false
   */
  readonly fullscreen = input<ModalFullscreen>(false);
  /** Custom formatter for the input's display string. Overrides the locale-aware default. */
  readonly formatDate = input<DateTimeFieldFormatter | undefined>(undefined);

  /** Emitted whenever the picker (popover/modal) open state changes. */
  readonly openChange = output<boolean>();

  readonly dateInput = viewChild.required<DateInputComponent>("dateInput");
  readonly calendar = viewChild<CalendarComponent>("calendar");
  readonly stepTimePicker = viewChild<TimePickerComponent>("stepTimePicker");
  readonly timeStep = viewChild<ElementRef<HTMLElement>>("timeStep");
  readonly overlayPanel = viewChild<ElementRef<HTMLElement>>("overlayPanel");

  readonly currentMonth = signal<Date>(new Date());
  readonly overlayOpen = signal<boolean>(false);
  readonly step = signal<DateTimeFieldStep>("date");
  readonly overlayMaxHeight = signal<number | null>(null);
  readonly dateStepWidth = signal<string | null>(null);
  readonly activeRangeEnd = signal<RangeEnd>("from");
  protected readonly slotPick = new SlotPickSource();

  // A parent handing back a copy of the same value keeps the pick in progress.
  private readonly settledValue = computed(() => this.value(), {
    equal: sameValue,
  });

  /** What the picker shows: the value plus any pick still missing its time. */
  protected readonly draft = linkedSignal<DateTimeDraft>(() =>
    toDraft(this.settledValue()),
  );
  protected readonly borrowedDates = linkedSignal<
    DateTimeFieldValue,
    BorrowedDates
  >({ source: () => this.settledValue(), computation: () => ({}) });
  protected readonly pendingTimes = linkedSignal<
    DateTimeFieldValue,
    PendingTimes
  >({
    source: () => this.settledValue(),
    computation: () => ({}),
  });

  readonly overlayPositions = computed<ConnectedPosition[]>(() => [
    {
      originX: "end",
      overlayX: "end",
      originY: "bottom",
      overlayY: "top",
      offsetY: 4,
    },
    {
      originX: "end",
      overlayX: "end",
      originY: "top",
      overlayY: "bottom",
      offsetY: -4,
    },
    {
      originX: "start",
      overlayX: "start",
      originY: "bottom",
      overlayY: "top",
      offsetY: 4,
    },
    {
      originX: "start",
      overlayX: "start",
      originY: "top",
      overlayY: "bottom",
      offsetY: -4,
    },
  ]);

  /** `aria-describedby` ids for the input: the wrapping form-field's feedback text, plus any set on the host. */
  readonly describedBy = controlDescribedBy();

  private readonly cvaDisabled = signal(false);
  // Shown instead of the formatted value until the input loses focus, so a commit
  // made mid-typing doesn't rewrite what is being typed.
  private readonly typedText = linkedSignal<DateTimeFieldValue, string | null>({
    source: () => this.settledValue(),
    computation: () => null,
  });
  private modalRef: ModalRef<DateTimeFieldValue> | null = null;
  protected pressingField = false;

  private onChange: (value: DateTimeFieldValue) => void = () => {};
  private onTouched: () => void = () => {};

  readonly fieldDisabled = computed(
    () =>
      this.inputDisabled() ||
      this.cvaDisabled() ||
      (this.fieldContext?.disabled() ?? false),
  );
  readonly disabled = computed(() => this.fieldDisabled());

  readonly touched = this.derived.touched;

  readonly dirty = this.derived.dirty;

  readonly invalid = computed(
    () =>
      this.invalidInput() ||
      this.derived.invalid() ||
      (this.fieldContext?.invalid() ?? false),
  );

  readonly resolvedSize = computed<InputSize>(
    () => this.size() ?? this.fieldContext?.size() ?? "default",
  );

  readonly paintsSurface = computed(
    () => !(this.fieldContext?.ownsSurface() ?? false),
  );

  readonly valid = computed(() => this.fieldContext?.valid() ?? false);

  readonly childContext: FieldContext = {
    size: computed(() => this.resolvedSize()),
    ownsSurface: computed(() => true),
    invalid: computed(() => this.invalid()),
    valid: computed(() => this.valid()),
    disabled: computed(() => this.disabled()),
    clearable: computed(() => this.clearableResolved()),
  };

  readonly ownsClearButton = true;

  readonly clearableResolved = computed(
    () => this.clearable() ?? this.fieldContext?.clearable() ?? true,
  );

  ngOnInit(): void {
    this.derived.connect();
  }

  ngDoCheck(): void {
    this.derived.sync();
  }

  readonly resolvedLayout = computed(() =>
    this.resolveBreakpointInput(this.layout()),
  );

  readonly useNativeTimeInput = computed(() => {
    const explicit = this.useNativeTimePicker();
    if (explicit !== undefined) {
      return this.resolveBreakpointInput(breakpointInput(explicit));
    }
    return (
      this.resolvedLayout() === "side-by-side" &&
      this.breakpointService.isBelowBreakpoint("md")()
    );
  });

  readonly resolvedGridVariant = computed<DateTimeFieldTimeGridVariant>(
    () =>
      this.timeGridVariant() ??
      (this.resolvedLayout() === "multi-step" ? "radio" : "button"),
  );

  private readonly dayConstraints = computed<DayConstraints>(() => ({
    disabledMatchers: this.resolvedDisabledMatchers(),
    availableDays: this.availableDays(),
    unavailableDays: this.unavailableDays(),
  }));

  readonly resolvedDisabledMatchers = computed<Matcher[]>(() => {
    const result: Matcher[] = [];
    const explicit = this.disabledMatchers();
    if (Array.isArray(explicit)) {
      result.push(...explicit);
    } else if (explicit !== undefined) {
      result.push(explicit);
    }
    const min = this.minDate();
    if (min) result.push({ before: min });
    const max = this.maxDate();
    if (max) result.push({ after: max });
    if (this.disablePast()) result.push({ before: this.startOfToday() });
    if (this.disableFuture()) result.push({ after: this.startOfToday() });
    return result;
  });

  readonly useNativePickerResolved = computed(() => {
    const v = this.useNativePicker();
    return typeof v === "boolean"
      ? v
      : this.breakpointService.isBelowBreakpoint(v)();
  });

  readonly modalEnabled = computed(() => {
    const m = this.modal();
    return typeof m === "boolean"
      ? m
      : this.breakpointService.isBelowBreakpoint(m)();
  });

  readonly useNativePickerEffective = computed(
    () =>
      this.useNativePickerResolved() &&
      this.mode() === "single" &&
      !this.modalEnabled(),
  );

  readonly useModal = computed(
    () => this.modalEnabled() && !this.useNativePickerEffective(),
  );

  readonly usePopover = computed(
    () => !this.useModal() && !this.useNativePickerEffective(),
  );

  readonly numberOfMonthsResolved = computed(() =>
    this.mode() === "range"
      ? Math.max(1, this.resolveBreakpointInput(this.numberOfMonths()))
      : 1,
  );

  readonly singleValue = computed(() => toSingle(this.draft()));
  readonly rangeValue = computed<RangeParts>(() => toRangeParts(this.draft()));
  readonly calendarValue = computed(() =>
    toCalendarValue(this.draft(), this.borrowedDates(), this.isSelectable),
  );
  /** Whether the calendar holds a whole pick: a date, or both ends of a range. */
  readonly datesPicked = computed(() => {
    const v = this.calendarValue();
    return v instanceof Date || !!v?.to;
  });

  readonly singleTime = computed(() =>
    timeOf(this.singleValue(), this.pendingTimes().single),
  );
  readonly fromTime = computed(() =>
    timeOf(this.rangeValue().from, this.pendingTimes().from),
  );
  readonly toTime = computed(() =>
    timeOf(this.rangeValue().to, this.pendingTimes().to),
  );

  readonly fromDateLabel = computed(() =>
    formatRangeEnd(
      this.shortDateFormatter(),
      this.rangeValue().from,
      this.fromTime(),
    ),
  );
  readonly toDateLabel = computed(() =>
    formatRangeEnd(
      this.shortDateFormatter(),
      this.rangeValue().to,
      this.toTime(),
    ),
  );

  readonly singleAvailableTimes = computed(() =>
    resolveAvailableTimes(this.availableTimes(), this.singleValue()),
  );
  readonly fromAvailableTimes = computed(() =>
    resolveAvailableTimes(this.availableTimes(), this.rangeValue().from),
  );
  // Until an end date is picked, the end time lands on the start day.
  readonly toAvailableTimes = computed(() =>
    resolveAvailableTimes(
      this.availableTimes(),
      this.rangeValue().to ?? this.rangeValue().from,
    ),
  );

  readonly nativeIsoValue = computed(() => {
    if (!this.useNativePickerEffective()) return "";
    const v = toSingle(this.value());
    return v ? `${toNativeDate(v)}T${getTimeOf(v)}` : "";
  });

  private readonly nativeBounds = computed(() =>
    nativeDateBounds({
      minDate: this.minDate(),
      maxDate: this.maxDate(),
      disablePast: this.disablePast(),
      disableFuture: this.disableFuture(),
    }),
  );

  // The date bounds are whole days, so the native bounds open at the first
  // minute of the earliest allowed day and close at the last of the latest.
  readonly nativeMin = computed(() => {
    const min = this.nativeBounds().min;
    return min ? `${toNativeDate(min)}T00:00` : undefined;
  });

  readonly nativeMax = computed(() => {
    const max = this.nativeBounds().max;
    return max ? `${toNativeDate(max)}T23:59` : undefined;
  });

  readonly nativeStep = computed(() =>
    this.minuteStep() > 1 && 60 % this.minuteStep() === 0
      ? this.minuteStep() * 60
      : undefined,
  );

  readonly effectivePlaceholder = computed(() => {
    const explicit = this.placeholder();
    if (explicit) return explicit;
    if (this.useNativePickerEffective()) return "";
    if (this.mode() === "range") return "";
    const timeHint = this.localeCode().startsWith("et") ? "tt:mm" : "hh:mm";
    return `${formatLocaleDateHint(this.localeCode())} ${timeHint}`;
  });

  readonly displayValue = computed(() => {
    const v = this.value();
    if (!v) return "";
    const customFormat = this.formatDate();
    if (customFormat) return customFormat(v);
    return this.defaultFormat(v);
  });

  readonly inputText = computed(() => this.typedText() ?? this.displayValue());

  private readonly shortDateFormatter = computed(() =>
    shortDateFormatter(this.localeCode()),
  );

  readonly shortSelectedDate = computed(() =>
    this.shortDateFormatter().format(this.singleValue() ?? new Date()),
  );

  readonly fromShortDate = computed(() =>
    this.formatShortDate(this.rangeValue().from),
  );
  readonly toShortDate = computed(() =>
    this.formatShortDate(this.rangeValue().to),
  );

  readonly rangeSwitch = computed(
    () => this.rangeTimeLayout() === "button-group" && !!this.availableTimes(),
  );
  readonly slotColumnsResolved = computed(
    () =>
      this.slotColumns() ??
      (this.rangeSwitch() && this.numberOfMonthsResolved() > 1 ? 9 : 4),
  );
  readonly toMinTime = computed(() =>
    endMinTime(this.rangeValue(), this.fromTime()),
  );
  readonly rangeDatesPicked = computed(
    () => this.mode() === "range" && this.datesPicked(),
  );
  readonly rangePanelId = computed(() => `${this.inputId()}-range-time`);

  readonly singleMonthRange = computed(
    () => this.mode() === "range" && this.numberOfMonthsResolved() === 1,
  );

  readonly nativeRangeTimes = computed(
    () =>
      this.useNativeTimeInput() &&
      !this.rangeSwitch() &&
      this.fromAvailableTimes() === undefined &&
      this.toAvailableTimes() === undefined,
  );

  readonly canClear = computed(
    () =>
      this.clearableResolved() &&
      !!this.value() &&
      !this.fieldDisabled() &&
      !this.readOnly(),
  );

  private initialOpenEmit = true;

  constructor() {
    effect(() => {
      this.settledValue();
      this.initialMonth();
      // While open, the calendar stays on the month the user navigated to.
      untracked(() => {
        if (!this.overlayOpen()) this.anchorMonthToDraft();
      });
    });

    effect(() => {
      const open = this.overlayOpen();
      if (this.initialOpenEmit) {
        this.initialOpenEmit = false;
        return;
      }
      this.openChange.emit(open);
    });

    effect(() => {
      // A breakpoint flip can switch between popover, modal and native picker,
      // or between layouts. Close any open picker so two never render at once.
      this.usePopover();
      this.useModal();
      this.resolvedLayout();
      this.useNativePickerEffective();
      this.useNativeTimeInput();
      // Disabling the field mid-pick drops the pick too.
      this.fieldDisabled();
      untracked(() => {
        if (!this.overlayOpen()) return;
        // A popover destroyed by the flip never reports its detach.
        this.stopResizeTracking();
        this.modalRef?.close();
        this.modalRef = null;
        this.overlayOpen.set(false);
        this.step.set("date");
        this.discardDraft();
      });
    });

    this.destroyRef.onDestroy(() => {
      this.stopResizeTracking();
      // The modal renders in the overlay container, outside this view.
      const ref = this.modalRef;
      this.modalRef = null;
      ref?.close();
    });
  }

  writeValue(value: DateTimeFieldValue): void {
    // A form writing the emitted value back keeps the pick in progress; a reset to
    // `null` drops it even when the value is already `null`.
    if (value !== null && sameValue(value, this.value())) return;
    this.typedText.set(null);
    this.value.set(value);
    this.discardDraft();
  }

  registerOnChange(fn: (value: DateTimeFieldValue) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }

  setDescribedBy(ids: string[]): void {
    this.describedBy.set(ids);
  }

  focus(): void {
    if (this.fieldDisabled()) return;
    this.dateInput().focusInput();
  }

  reset(): void {
    if (this.fieldDisabled() || this.readOnly()) return;
    this.commitValue(null);
  }

  handleInputFocusOut(event?: FocusEvent): void {
    this.typedText.set(null);
    if (this.useNativePickerEffective()) this.dateInput().resetInputValue();
    // The picker renders outside the host and touches the field when it closes.
    if (this.overlayOpen()) return;
    // Safari doesn't focus a pressed button, so a press inside the field counts too.
    const pressed = this.pressingField;
    this.pressingField = false;
    const next = (event?.relatedTarget ?? null) as Node | null;
    if (pressed || (next && this.hostEl.nativeElement.contains(next))) return;
    // A typed date still waiting for its time doesn't outlive the field losing focus.
    this.discardDraft();
    this.onTouched();
  }

  handleClear(): void {
    this.reset();
  }

  handleIconClick(): void {
    if (this.fieldDisabled()) return;

    if (this.useNativePickerEffective()) {
      this.openNativePicker();
      return;
    }

    if (this.useModal()) {
      if (!this.overlayOpen()) {
        this.anchorMonthToDraft();
        this.openModal();
      }
      return;
    }

    if (this.overlayOpen()) {
      this.overlayOpen.set(false);
      this.step.set("date");
      this.discardDraft();
      this.onTouched();
    } else {
      this.activeRangeEnd.set("from");
      this.anchorMonthToDraft();
      this.overlayOpen.set(true);
    }
  }

  handleInputChange(value: string): void {
    if (this.readOnly() || this.fieldDisabled()) return;

    if (this.useNativePickerEffective()) {
      this.handleNativeInputChange(value);
      return;
    }

    if (value === "") {
      this.commitValue(null);
      return;
    }

    if (this.mode() !== "single") return;

    const parsed = this.parseDateTimeText(value);
    if (parsed && this.isSelectable(parsed.date)) {
      this.updateDraft(parsed.date, parsed.pending ? { single: true } : {});
      this.revealMonth(parsed.date);
    }
    this.typedText.set(value);
  }

  handleCalendarSelect(): void {
    const calendar = this.calendar();
    if (!calendar) return;
    const { value, pending, borrowed } = combineCalendarSelection(
      calendar.value() as Date | RangeParts | null,
      this.mode() === "range",
      this.draft(),
      this.pendingTimes(),
      this.borrowedDates(),
      this.availableTimes(),
    );
    this.updateDraft(value, pending, borrowed);
    if (!this.datesPicked()) this.activeRangeEnd.set("from");
    if (
      this.datesPicked() &&
      this.autoAdvanceToTime() &&
      this.resolvedLayout() === "multi-step"
    ) {
      this.goToTimeStep();
      // The calendar is swapped out without warning; the moved focus alone
      // doesn't say why.
      this.liveAnnouncer.announce(
        this.selectTimeLabel() ??
          this.translationService.translate("date-time-field.select-time"),
        "polite",
      );
    }
  }

  handleTimeSelect(time: string | null): void {
    if (!time) return;
    const baseDate = this.singleValue() ?? new Date();
    this.applySingleTime(time);
    if (
      this.slotPick.take() &&
      this.isCommitted() &&
      this.closesOnSlotPick(baseDate)
    ) {
      this.closeOverlay();
    }
  }

  // A click on the slot that is already selected closes like a new pick does.
  handleSingleSlotClick(event: Event): void {
    const slot = reclickedSlot(event, this.singleTime());
    if (slot) this.handleTimeSelect(slot);
  }

  // Arrow keys only move the selection; Enter or Space confirms the slot and
  // closes, like a click does.
  handleSingleSlotKeydown(event: KeyboardEvent): void {
    this.slotPick.set(false);
    const slot = confirmedSlot(event);
    if (!slot) return;
    const baseDate = this.singleValue() ?? new Date();
    if (!this.closesOnSlotPick(baseDate)) return;
    event.preventDefault();
    this.applySingleTime(slot);
    if (this.isCommitted()) this.closeOverlay();
  }

  private closesOnSlotPick(baseDate: Date): boolean {
    return (
      this.resolvedLayout() === "multi-step" &&
      !!resolveAvailableTimes(this.availableTimes(), baseDate)
    );
  }

  handleRangeTimeSelect(kind: RangeEnd, time: string | null): void {
    if (!time) return;
    const { value, pending, borrowed } = applyRangeTime(
      kind,
      time,
      this.rangeValue(),
      this.pendingTimes(),
      this.borrowedDates(),
      new Date(),
    );
    this.updateDraft(value, pending, borrowed);
  }

  // Clearing a native time input leaves that time to be picked again.
  handleNativeTimeChange(time: string | null): void {
    if (time) {
      this.handleTimeSelect(time);
    } else if (this.singleValue()) {
      this.updateDraft(
        this.singleValue(),
        { single: true },
        this.borrowedDates(),
      );
    }
  }

  handleNativeRangeTimeChange(kind: RangeEnd, time: string | null): void {
    if (time) {
      this.handleRangeTimeSelect(kind, time);
    } else if (this.rangeValue()[kind]) {
      this.updateDraft(
        this.rangeValue(),
        { ...this.pendingTimes(), [kind]: true },
        this.borrowedDates(),
      );
    }
  }

  // A time picked before any date lands on today; if today can't be picked, it
  // waits in the picker for the date picked next.
  private applySingleTime(time: string): void {
    const date = this.singleValue();
    this.updateDraft(
      combineDateTime(date ?? new Date(), time),
      {},
      date ? this.borrowedDates() : { single: true },
    );
  }

  handleRangeSlotSelect(kind: RangeEnd, time: string | null): void {
    this.handleRangeTimeSelect(kind, time);
    if (
      this.slotPick.take() &&
      time &&
      kind === "from" &&
      this.rangeSwitch() &&
      this.rangeTimeAutoSwitch() &&
      this.rangeDatesPicked()
    ) {
      this.activeRangeEnd.set("to");
      // The end day may lack the clicked slot, which would take focus with it.
      afterNextRender(() => this.focusTimeStep(), { injector: this.injector });
      // The panel swap is silent otherwise; touch screen reader users trigger it too.
      this.liveAnnouncer.announce(
        this.translationService.translate("date-time-field.range-end-active"),
        "polite",
      );
    }
  }

  // A click on the start slot that is already selected switches like a new pick does.
  handleRangeSlotClick(
    kind: RangeEnd,
    time: string | null,
    event: Event,
  ): void {
    const slot = reclickedSlot(event, time);
    if (slot) this.handleRangeSlotSelect(kind, slot);
  }

  // Arrow keys only move the selection; Enter or Space on a start slot confirms it
  // and switches to the end time, like a click does.
  handleRangeSlotKeydown(kind: RangeEnd, event: KeyboardEvent): void {
    this.slotPick.set(false);
    const slot = confirmedSlot(event);
    if (!slot || kind !== "from" || !this.rangeSwitch()) return;
    event.preventDefault();
    this.slotPick.set(true);
    this.handleRangeSlotSelect(kind, slot);
  }

  goToTimeStep(): void {
    const width = this.overlayPanel()?.nativeElement.offsetWidth;
    this.dateStepWidth.set(width ? `${width}px` : null);
    this.step.set("time");
    afterNextRender(() => this.focusTimeStep(), { injector: this.injector });
  }

  goToDateStep(): void {
    this.step.set("date");
    afterNextRender(() => this.calendar()?.focusActiveCell(), {
      injector: this.injector,
    });
  }

  handleCurrentMonthChange(month: Date): void {
    this.currentMonth.set(month);
  }

  closeOverlay(): void {
    if (!this.overlayOpen()) return;
    this.overlayOpen.set(false);
    this.step.set("date");
    this.discardDraft();
    this.onTouched();
    this.focusIconButton();
  }

  handleOverlayOutsideClick(event: MouseEvent): void {
    if (!this.overlayOpen()) return;
    const host = this.hostEl.nativeElement as HTMLElement;
    const target = event.target as Node | null;
    if (target && host.contains(target)) return;
    this.overlayOpen.set(false);
    this.step.set("date");
    this.discardDraft();
    this.onTouched();
  }

  handleOverlayAttached(): void {
    this.updateOverlayMaxHeight();
    this.startResizeTracking();
    if (this.step() === "time") {
      this.focusTimeStep();
      return;
    }
    this.calendar()?.focusActiveCell();
  }

  // The step's trigger button is gone after the swap, so move focus into the
  // new step rather than letting it fall back to the overlay root. Native time
  // inputs have no picker instance, and an empty state has only the Back button.
  private focusTimeStep(): void {
    this.stepTimePicker()?.focusActiveItem();
    const container =
      this.timeStep()?.nativeElement ?? this.overlayPanel()?.nativeElement;
    // A slot grid without slots has nothing to focus.
    if (container && !container.contains(document.activeElement)) {
      focusTimeStepFallback(container);
    }
  }

  handleOverlayDetached(): void {
    this.stopResizeTracking();
    this.closeOverlay();
  }

  private readonly updateOverlayMaxHeight = () =>
    this.overlayMaxHeight.set(overlayMaxHeight(this.hostEl.nativeElement));

  // Set only once the overlay has attached in a browser, so teardown never touches `window` on the server.
  private stopResizeTracking: () => void = () => {};

  private startResizeTracking(): void {
    this.stopResizeTracking();
    window.addEventListener("resize", this.updateOverlayMaxHeight);
    this.stopResizeTracking = () => {
      window.removeEventListener("resize", this.updateOverlayMaxHeight);
      this.stopResizeTracking = () => {};
    };
  }

  handleOverlayKeydown(event: KeyboardEvent): void {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      this.closeOverlay();
    }
  }

  private focusIconButton(): void {
    const host = this.hostEl.nativeElement as HTMLElement;
    host.querySelector<HTMLElement>(".tedi-date-input__icon")?.focus();
  }

  private openNativePicker(): void {
    const host = this.hostEl.nativeElement as HTMLElement;
    const input = host.querySelector<HTMLInputElement>(
      ".tedi-date-input__input",
    );
    if (!input) return;
    if (typeof input.showPicker === "function") {
      try {
        input.showPicker();
        return;
      } catch {
        /* showPicker may throw outside a user gesture — fall through */
      }
    }
    input.focus();
  }

  private openModal(): void {
    this.overlayOpen.set(true);
    const data: DateTimeFieldModalData = {
      value: this.draft(),
      pendingTimes: this.pendingTimes(),
      borrowedDates: this.borrowedDates(),
      currentMonth: this.currentMonth(),
      mode: this.mode(),
      selectionLevel: this.selectionLevel(),
      localeCode: this.localeCode(),
      showOutsideDays: this.showOutsideDays(),
      showWeekNumbers: this.showWeekNumbers(),
      numberOfMonths: this.numberOfMonthsResolved(),
      monthYearSelectType: this.monthYearSelectType(),
      minYear: this.minYear(),
      maxYear: this.maxYear(),
      required: this.required(),
      disabledMatchers: this.resolvedDisabledMatchers(),
      availableDays: this.availableDays(),
      unavailableDays: this.unavailableDays(),
      shouldDisableMonth: this.shouldDisableMonth(),
      shouldDisableYear: this.shouldDisableYear(),
      minuteStep: this.minuteStep(),
      slotColumns: this.slotColumnsResolved(),
      layout: this.resolvedLayout(),
      gridVariant: this.resolvedGridVariant(),
      useNativeTimeInput: this.useNativeTimeInput,
      timeHeading: this.timeHeading(),
      rangeTimeLayout: this.rangeTimeLayout(),
      rangeTimeAutoSwitch: this.rangeTimeAutoSwitch(),
      autoAdvanceToTime: this.autoAdvanceToTime(),
      backLabel: this.backLabel(),
      selectTimeLabel: this.selectTimeLabel(),
      availableTimes: this.availableTimes(),
      size: this.resolvedSize(),
    };

    const ref = this.modalService.open<
      DateTimeFieldValue,
      DateTimeFieldModalData
    >(DateTimeFieldModalComponent, {
      data,
      size: "small",
      // Shrink-wraps the calendar and time picker; `maxWidth` keeps it inside narrow viewports.
      width: "fit-content",
      position: "center",
      fullscreen: this.fullscreen(),
      maxWidth: "95vw",
    });
    this.modalRef = ref;

    ref.closed.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (this.modalRef !== ref) return;
      this.modalRef = null;
      this.overlayOpen.set(false);
      this.onTouched();
      if (result === undefined || sameValue(result, this.value())) {
        this.discardDraft();
        return;
      }
      this.commitValue(result);
    });
  }

  // Chrome fires `input` per keystroke once every segment is filled, so a rejected
  // value stays while the user types and is put back on blur. A segment cleared
  // mid-edit reports "" too; only a fully cleared input clears the value.
  private handleNativeInputChange(value: string): void {
    if (value === "") {
      if (!this.dateInput().hasPartialInput()) this.commitValue(null);
      return;
    }
    const parsed = this.parseNativeValue(value);
    if (parsed) this.commitValue(parsed);
  }

  private parseNativeValue(value: string): Date | null {
    const [datePart, timePart] = value.split("T");
    const [year, month, day] = datePart.split("-").map(Number);
    const [hour, minute] = (timePart ?? "00:00").split(":").map(Number);
    if (![year, month, day, hour, minute].every((n) => Number.isFinite(n))) {
      return null;
    }
    const parsed = new Date(year, month - 1, day, hour, minute);
    if (
      parsed.getFullYear() !== year ||
      parsed.getMonth() !== month - 1 ||
      parsed.getDate() !== day
    ) {
      return null;
    }
    return this.isSelectable(parsed) &&
      isTimeOffered(this.availableTimes(), parsed, timePart ?? "00:00")
      ? parsed
      : null;
  }

  // A date typed without a time keeps the current time if the new day offers it, or waits for one
  // in the picker.
  private parseDateTimeText(
    value: string,
  ): { date: Date; pending: boolean } | undefined {
    const input = value.trim();
    const timeMatch = input.match(/^(.*?)[\sT]+(\d{1,2}):(\d{2})$/);
    if (timeMatch) {
      const datePart = parseLocaleDate(timeMatch[1], this.localeCode());
      if (!datePart) return undefined;
      const hour = Number(timeMatch[2]);
      const minute = Number(timeMatch[3]);
      if (hour > 23 || minute > 59) return undefined;
      const time = `${hour}:${minute}`;
      if (!isTimeOffered(this.availableTimes(), datePart, time)) {
        return undefined;
      }
      return { date: combineDateTime(datePart, time), pending: false };
    }
    const dateOnly = parseLocaleDate(input, this.localeCode());
    if (!dateOnly) return undefined;
    const current = this.singleTime();
    const time =
      current && isTimeOffered(this.availableTimes(), dateOnly, current)
        ? current
        : null;
    return {
      date: combineDateTime(dateOnly, time ?? "00:00"),
      pending: !time,
    };
  }

  /** Shows `next` in the picker, and emits what of it has both a date and a time. */
  private updateDraft(
    next: DateTimeDraft,
    pending: PendingTimes,
    borrowed: BorrowedDates = {},
  ): void {
    const emitted = emittableValue(next, pending, borrowed, this.isSelectable);
    if (emitted !== undefined) {
      this.emitValue(emitted);
      // A form that rewrote the value from `onChange` has already reset the draft.
      if (!sameValue(this.value(), emitted)) return;
    }
    this.draft.set(next);
    this.pendingTimes.set(pending);
    this.borrowedDates.set(borrowed);
  }

  private anchorMonthToDraft(): void {
    const anchor = this.deriveAnchor(this.draft()) ?? this.initialMonth();
    if (anchor) this.currentMonth.set(startOfMonth(anchor));
  }

  // Moves the calendar only when `date` falls outside the months it shows.
  private revealMonth(date: Date): void {
    const first = this.currentMonth();
    const offset =
      (date.getFullYear() - first.getFullYear()) * 12 +
      date.getMonth() -
      first.getMonth();
    if (offset < 0 || offset >= this.numberOfMonthsResolved()) {
      this.currentMonth.set(startOfMonth(date));
    }
  }

  private isCommitted(): boolean {
    const emitted = emittableValue(
      this.draft(),
      this.pendingTimes(),
      this.borrowedDates(),
      this.isSelectable,
    );
    return emitted !== undefined && sameValue(emitted, this.value());
  }

  private readonly isSelectable = (date: Date): boolean =>
    isDaySelectable(date, this.dayConstraints());

  private discardDraft(): void {
    this.draft.set(toDraft(this.value()));
    this.pendingTimes.set({});
    this.borrowedDates.set({});
  }

  private commitValue(next: DateTimeFieldValue): void {
    this.emitValue(next);
    this.draft.set(toDraft(next));
    this.pendingTimes.set({});
    this.borrowedDates.set({});
  }

  private emitValue(next: DateTimeFieldValue): void {
    this.typedText.set(null);
    if (sameValue(next, this.value())) return;
    this.value.set(next);
    this.onChange(next);
    this.onTouched();
  }

  private defaultFormat(value: Date | DateTimeRange): string {
    if (value instanceof Date) return this.formatSingle(value);
    // A range still missing its end keeps the dash, so it doesn't read as a single value.
    const to = value.to ? this.formatSingle(value.to) : "";
    return `${this.formatSingle(value.from)} – ${to}`;
  }

  private formatSingle(date: Date): string {
    return `${formatLocaleDate(date, this.localeCode())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  private formatShortDate(date: Date | undefined): string {
    return date ? this.shortDateFormatter().format(date) : "";
  }

  private deriveAnchor(value: DateTimeDraft): Date | null {
    if (!value) return null;
    if (value instanceof Date) return value;
    return value.from ?? null;
  }

  private resolveBreakpointInput<T>(v: BreakpointObject<T>): T {
    if (
      v.xxl !== undefined &&
      this.breakpointService.isAboveBreakpoint("xxl")()
    )
      return v.xxl;
    if (v.xl !== undefined && this.breakpointService.isAboveBreakpoint("xl")())
      return v.xl;
    if (v.lg !== undefined && this.breakpointService.isAboveBreakpoint("lg")())
      return v.lg;
    if (v.md !== undefined && this.breakpointService.isAboveBreakpoint("md")())
      return v.md;
    if (v.sm !== undefined && this.breakpointService.isAboveBreakpoint("sm")())
      return v.sm;
    return v.xs;
  }

  private startOfToday(): Date {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }
}
