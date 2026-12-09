import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  ViewEncapsulation,
} from "@angular/core";
import {
  DateRange,
  getMonthNames,
  isSameMonth,
} from "../../../../utils/date.util";
import { TediTranslationService } from "../../../../services/translation/translation.service";

type MonthPredicate = (month: Date) => boolean;
type RangePosition = "start" | "middle" | "end";

const monthKey = (date: Date) => date.getFullYear() * 12 + date.getMonth();

@Component({
  selector: "tedi-calendar-month-grid",
  standalone: true,
  templateUrl: "./calendar-month-grid.component.html",
  styleUrl: "./calendar-month-grid.component.scss",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarMonthGridComponent {
  readonly year = input.required<number>();
  readonly selectedMonth = input<Date | null>(null);
  readonly range = input<DateRange | null>(null);
  readonly localeCode = input<string>("et-EE");
  readonly monthNameFormat = input<"long" | "short">("short");
  readonly isMonthDisabled = input<MonthPredicate>(() => false);
  readonly inputDisabled = input<boolean>(false);

  readonly monthSelect = output<Date>();

  private readonly translation = inject(TediTranslationService);

  readonly monthNames = computed(() =>
    getMonthNames(this.localeCode(), this.monthNameFormat()),
  );

  readonly monthLongNames = computed(() =>
    getMonthNames(this.localeCode(), "long"),
  );

  readonly rows = computed<number[][]>(() => {
    const indices = Array.from({ length: 12 }, (_, i) => i);
    const rows: number[][] = [];
    for (let i = 0; i < indices.length; i += 3) {
      rows.push(indices.slice(i, i + 3));
    }
    return rows;
  });

  readonly gridAriaLabel = computed(() =>
    this.translation.translate("date-picker.choose-month"),
  );

  private readonly today = new Date();

  monthDate(index: number): Date {
    return new Date(this.year(), index, 1);
  }

  isSelected(index: number): boolean {
    const date = this.monthDate(index);
    const selected = this.selectedMonth();
    if (selected && isSameMonth(selected, date)) return true;
    const range = this.range();
    if (!range) return false;
    return (
      isSameMonth(range.from, date) ||
      (!!range.to && isSameMonth(range.to, date))
    );
  }

  rangePosition(index: number): RangePosition | null {
    const range = this.range();
    if (!range?.to) return null;
    const a = monthKey(range.from);
    const b = monthKey(range.to);
    const start = Math.min(a, b);
    const end = Math.max(a, b);
    const key = monthKey(this.monthDate(index));
    if (start === end || key < start || key > end) return null;
    if (key === start) return "start";
    return key === end ? "end" : "middle";
  }

  isCurrent(index: number): boolean {
    return isSameMonth(this.today, this.monthDate(index));
  }

  isDisabled(index: number): boolean {
    if (this.inputDisabled()) return true;
    return this.isMonthDisabled()(this.monthDate(index));
  }

  handleClick(index: number): void {
    if (this.isDisabled(index)) return;
    this.monthSelect.emit(this.monthDate(index));
  }
}
