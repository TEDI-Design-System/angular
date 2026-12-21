export type { DateRange } from "../../../utils/date.util";
export type CalendarView = "days" | "months" | "years";
export type DateFieldMode = "single" | "multiple" | "range";

export type DayPredicate = (date: Date) => boolean;
/** Whitelist or blacklist of days: an explicit `Date[]` or a predicate. */
export type DayAvailabilityInput = Date[] | DayPredicate | undefined;
export type MonthPredicate = (month: Date) => boolean;
export type YearPredicate = (year: Date) => boolean;
