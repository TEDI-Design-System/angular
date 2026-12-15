import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  Signal,
  signal,
  viewChild,
  ViewEncapsulation,
} from "@angular/core";
import { TediTranslationService } from "../../../../services/translation/translation.service";
import { _IdGenerator, LiveAnnouncer } from "@angular/cdk/a11y";
import { NgTemplateOutlet } from "@angular/common";
import { ButtonComponent } from "../../../buttons/button/button.component";
import { IconComponent } from "../../../base/icon/icon.component";
import { ModalComponent } from "../../../overlay/modal/modal.component";
import { ModalContentComponent } from "../../../overlay/modal/modal-content/modal-content.component";
import { ModalFooterComponent } from "../../../overlay/modal/modal-footer/modal-footer.component";
import { ModalHeaderComponent } from "../../../overlay/modal/modal-header/modal-header.component";
import { ModalRef } from "../../../overlay/modal/modal-ref";
import { MODAL_DATA } from "../../../overlay/modal/modal.types";
import { TediTranslationPipe } from "../../../../services/translation/translation.pipe";
import { CalendarComponent } from "../../../content/calendar/calendar.component";
import { TimePickerComponent } from "../../time-picker/time-picker.component";
import { TimeFieldComponent } from "../../time-field/time-field.component";
import { FormFieldComponent } from "../../form-field/form-field.component";
import { LabelComponent } from "../../../content/label/label.component";
import { EmptyStateComponent } from "../../../content/empty-state/empty-state.component";
import { InputSize } from "../../form-field/field-context.token";
import { CalendarView } from "../../../content/calendar/types";
import { Matcher } from "../../../../utils/matchers.util";
import {
  DateTimeFieldLayout,
  DateTimeFieldMode,
  DateTimeFieldRangeTimeLayout,
  DateTimeFieldStep,
  DateTimeFieldTimeGridVariant,
  DateTimeFieldValue,
} from "../date-time-field.component";
import {
  applyRangeTime,
  combineCalendarSelection,
  combineDateTime,
  DateTimeDraft,
  DateTimeFieldAvailableTimes,
  DayAvailabilityInput,
  endMinTime,
  formatRangeEnd,
  emittableValue,
  isDaySelectable,
  MonthPredicate,
  PendingTimes,
  RangeEnd,
  RangeParts,
  resolveAvailableTimes,
  shortDateFormatter,
  SlotPickSource,
  timeOf,
  toRangeParts,
  toSingle,
  YearPredicate,
} from "../date-time-field.util";
import { DateTimeFieldRangeSwitchComponent } from "../date-time-field-range-switch/date-time-field-range-switch.component";

export interface DateTimeFieldModalData {
  value: DateTimeDraft;
  pendingTimes: PendingTimes;
  currentMonth: Date;
  mode: DateTimeFieldMode;
  selectionLevel: CalendarView;
  localeCode: string;
  showOutsideDays: boolean;
  showWeekNumbers: boolean;
  numberOfMonths: number;
  monthYearSelectType: "dropdown" | "grid";
  minYear: number | null;
  maxYear: number | null;
  required: boolean;
  disabledMatchers: Matcher[];
  availableDays: DayAvailabilityInput;
  unavailableDays: DayAvailabilityInput;
  shouldDisableMonth: MonthPredicate | undefined;
  shouldDisableYear: YearPredicate | undefined;
  layout: DateTimeFieldLayout;
  useNativeTimeInput: Signal<boolean>;
  minuteStep: number;
  slotColumns: number;
  gridVariant: DateTimeFieldTimeGridVariant;
  timeHeading: string | undefined;
  rangeTimeLayout: DateTimeFieldRangeTimeLayout;
  rangeTimeAutoSwitch: boolean;
  autoAdvanceToTime: boolean;
  backLabel: string | undefined;
  selectTimeLabel: string | undefined;
  availableTimes: DateTimeFieldAvailableTimes;
  size: InputSize;
}

@Component({
  selector: "tedi-date-time-field-modal",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    NgTemplateOutlet,
    ButtonComponent,
    IconComponent,
    CalendarComponent,
    TimePickerComponent,
    TimeFieldComponent,
    FormFieldComponent,
    LabelComponent,
    EmptyStateComponent,
    DateTimeFieldRangeSwitchComponent,
    ModalComponent,
    ModalContentComponent,
    ModalFooterComponent,
    ModalHeaderComponent,
    TediTranslationPipe,
  ],
  templateUrl: "./date-time-field-modal.component.html",
  styleUrl: "./date-time-field-modal.component.scss",
})
export class DateTimeFieldModalComponent {
  readonly data = inject(MODAL_DATA) as DateTimeFieldModalData;
  private readonly ref = inject(ModalRef<DateTimeFieldValue>);

  readonly calendar = viewChild<CalendarComponent>("calendar");
  readonly timePicker = viewChild(TimePickerComponent);
  private readonly injector = inject(Injector);
  readonly content = viewChild("content", { read: ElementRef<HTMLElement> });

  readonly draft = signal<DateTimeDraft>(this.data.value);
  readonly pendingTimes = signal<PendingTimes>(this.data.pendingTimes);
  readonly month = signal<Date>(this.data.currentMonth);

  readonly isRange = this.data.mode === "range";
  readonly multiStep = this.data.layout === "multi-step";
  readonly singleMonthRange = this.isRange && this.data.numberOfMonths === 1;
  readonly wideStep = this.isRange && this.data.numberOfMonths > 1;
  readonly step = signal<DateTimeFieldStep>("date");
  readonly dateStepWidth = signal<string | null>(null);
  readonly rangeSwitch =
    this.data.rangeTimeLayout === "button-group" && !!this.data.availableTimes;
  readonly activeRangeEnd = signal<RangeEnd>("from");
  private readonly idGenerator = inject(_IdGenerator);
  readonly rangePanelId = this.idGenerator.getId(
    "tedi-date-time-field-modal-range-time-",
  );
  readonly timeInputId = this.idGenerator.getId(
    "tedi-date-time-field-modal-time-",
  );
  readonly titleKey = computed(() => {
    if (!this.multiStep) return "date-time-field.modal-title";
    return this.step() === "date"
      ? "date-field.modal-title"
      : "date-time-field.time-heading";
  });
  readonly canAdvance = computed(() =>
    this.isRange ? !!this.rangeValue().to : !!this.singleValue(),
  );
  // A time picked before any date lands on today, which may not be allowed.
  private readonly onDisallowedToday = signal(false);
  readonly canConfirm = computed(
    () =>
      !this.draft() ||
      (emittableValue(this.draft(), this.pendingTimes()) !== undefined &&
        !this.onDisallowedToday()),
  );

  readonly singleValue = computed(() => toSingle(this.draft()));
  readonly rangeValue = computed<RangeParts>(() => toRangeParts(this.draft()));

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
      this.shortDateFormatter,
      this.rangeValue().from,
      this.fromTime(),
    ),
  );
  readonly toDateLabel = computed(() =>
    formatRangeEnd(
      this.shortDateFormatter,
      this.rangeValue().to,
      this.toTime(),
    ),
  );

  readonly singleSlots = computed(() =>
    resolveAvailableTimes(this.data.availableTimes, this.singleValue()),
  );
  readonly fromSlots = computed(() =>
    resolveAvailableTimes(this.data.availableTimes, this.rangeValue().from),
  );
  // Until an end date is picked, the end time lands on the start day.
  readonly toSlots = computed(() =>
    resolveAvailableTimes(
      this.data.availableTimes,
      this.rangeValue().to ?? this.rangeValue().from,
    ),
  );

  readonly toMinTime = computed(() =>
    endMinTime(this.rangeValue(), this.fromTime()),
  );
  readonly rangeDatesPicked = computed(
    () => !!this.rangeValue().from && !!this.rangeValue().to,
  );

  readonly fromShortDate = computed(() =>
    this.formatShortDate(this.rangeValue().from),
  );
  readonly toShortDate = computed(() =>
    this.formatShortDate(this.rangeValue().to),
  );

  confirm(): void {
    if (!this.canConfirm()) return;
    this.ref.close(emittableValue(this.draft(), this.pendingTimes()));
  }

  goToTimeStep(): void {
    const width = this.content()?.nativeElement.offsetWidth;
    this.dateStepWidth.set(width ? `${width}px` : null);
    this.step.set("time");
    // The control that led here is gone after the swap.
    afterNextRender(() => this.focusTimeStep(), { injector: this.injector });
  }

  goToDateStep(): void {
    this.step.set("date");
    // The Back button that had focus is gone after the swap.
    afterNextRender(() => this.calendar()?.focusActiveCell(), {
      injector: this.injector,
    });
  }

  handleCalendarSelect(): void {
    const calendar = this.calendar();
    if (!calendar) return;
    const { value, pending } = combineCalendarSelection(
      calendar.value() as Date | RangeParts | null,
      this.isRange,
      this.draft(),
      this.pendingTimes(),
      this.data.availableTimes,
    );
    this.onDisallowedToday.set(false);
    this.draft.set(value);
    this.pendingTimes.set(pending);
    if (!this.rangeValue().to) this.activeRangeEnd.set("from");
    if (this.multiStep && this.data.autoAdvanceToTime && this.canAdvance()) {
      this.goToTimeStep();
      // The calendar is swapped out without warning; the moved focus alone
      // doesn't say why.
      this.liveAnnouncer.announce(
        this.data.selectTimeLabel ??
          this.translationService.translate("date-time-field.select-time"),
        "polite",
      );
    }
  }

  // Native time inputs have no picker instance, hence the DOM fallback.
  private focusTimeStep(): void {
    const picker = this.timePicker();
    if (picker) {
      picker.focusActiveItem();
      return;
    }
    const content = this.content()?.nativeElement as HTMLElement | undefined;
    content?.querySelector("input")?.focus();
  }

  handleTimeSelect(time: string | null): void {
    if (!time) return;
    if (!this.singleValue()) this.flagDisallowedToday();
    const base = this.singleValue() ?? new Date();
    this.draft.set(combineDateTime(base, time));
    this.pendingTimes.set({});
  }

  handleRangeTimeSelect(kind: RangeEnd, time: string | null): void {
    if (!time) return;
    if (!this.rangeValue().from) this.flagDisallowedToday();
    const next = applyRangeTime(
      kind,
      time,
      this.rangeValue(),
      this.pendingTimes(),
      new Date(),
    );
    this.draft.set(next.value);
    this.pendingTimes.set(next.pending);
  }

  private flagDisallowedToday(): void {
    this.onDisallowedToday.set(!isDaySelectable(new Date(), this.data));
  }

  protected readonly slotPick = new SlotPickSource();
  private readonly liveAnnouncer = inject(LiveAnnouncer);
  private readonly translationService = inject(TediTranslationService);

  handleRangeSlotSelect(kind: RangeEnd, time: string | null): void {
    this.handleRangeTimeSelect(kind, time);
    if (
      this.slotPick.take() &&
      time &&
      kind === "from" &&
      this.rangeSwitch &&
      this.data.rangeTimeAutoSwitch &&
      this.rangeValue().to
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

  private readonly shortDateFormatter = shortDateFormatter(
    this.data.localeCode,
  );

  private formatShortDate(date: Date | undefined): string {
    return date ? this.shortDateFormatter.format(date) : "";
  }
}
