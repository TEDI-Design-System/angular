import { isSameDay } from "../../../utils/date.util";
import { matchAny, Matcher } from "../../../utils/matchers.util";
import type { DayAvailabilityInput } from "../../content/calendar/types";

export type DateTimeFieldAvailableTimes =
  string[] | ((date: Date) => string[]) | undefined;

export type RangeParts = { from?: Date; to?: Date };
export type RangeEnd = "from" | "to";
export type {
  DayAvailabilityInput,
  MonthPredicate,
  YearPredicate,
} from "../../content/calendar/types";

export const toSingle = (
  value: Date | RangeParts | null | undefined,
): Date | null => (value instanceof Date ? value : null);

export const toRangeParts = (
  value: Date | RangeParts | null | undefined,
): RangeParts => (!value || value instanceof Date ? {} : value);

/** Shown in place of a time that is still to be picked. */
export const EMPTY_TIME = "--:--";

export const pad = (n: number): string => String(n).padStart(2, "0");

export const getTimeOf = (d: Date | undefined | null): string =>
  d ? `${pad(d.getHours())}:${pad(d.getMinutes())}` : "00:00";

export const combineDateTime = (date: Date, time: string): Date => {
  const [h, m] = time.split(":").map(Number);
  const result = new Date(date);
  result.setHours(Number.isFinite(h) ? h : 0, Number.isFinite(m) ? m : 0, 0, 0);
  return result;
};

export const resolveAvailableTimes = (
  availableTimes: DateTimeFieldAvailableTimes,
  date: Date | null | undefined,
): string[] | undefined => {
  if (!availableTimes) return undefined;
  if (typeof availableTimes === "function") {
    return availableTimes(date ?? new Date());
  }
  return availableTimes;
};

export interface DayConstraints {
  disabledMatchers: Matcher[];
  availableDays: DayAvailabilityInput;
  unavailableDays: DayAvailabilityInput;
}

const matchesDays = (days: Date[] | ((date: Date) => boolean), date: Date) =>
  typeof days === "function"
    ? days(date)
    : days.some((day) => isSameDay(day, date));

/** Whether the calendar would let `date` be picked. */
export const isDaySelectable = (date: Date, c: DayConstraints): boolean =>
  !matchAny(date, c.disabledMatchers) &&
  (c.availableDays === undefined || matchesDays(c.availableDays, date)) &&
  (c.unavailableDays === undefined || !matchesDays(c.unavailableDays, date));

/** Whether `time` is one of the slots `date` offers; always `true` without slots. */
export const isTimeOffered = (
  availableTimes: DateTimeFieldAvailableTimes,
  date: Date,
  time: string,
): boolean => {
  const slots = resolveAvailableTimes(availableTimes, date);
  if (!slots?.length) return true;
  const normalised = getTimeOf(combineDateTime(date, time));
  return slots.some(
    (slot) => getTimeOf(combineDateTime(date, slot)) === normalised,
  );
};

/** Ends whose date is picked but whose time isn't yet; such a value is kept in the picker and not emitted. */
export type PendingTimes = Partial<Record<"single" | RangeEnd, boolean>>;

/** `date`'s time, or `null` while there is no date or its time is still to be picked. */
export const timeOf = (
  date: Date | null | undefined,
  pending?: boolean,
): string | null => (date && !pending ? getTimeOf(date) : null);

/** Whether every picked end has a date and a time, and the range doesn't end before it starts. */
export const isComplete = (
  value: Date | RangeParts | null,
  pending: PendingTimes,
): boolean => {
  if (value instanceof Date) return !pending.single;
  const range = toRangeParts(value);
  return (
    !!range.from &&
    !!range.to &&
    !pending.from &&
    !pending.to &&
    range.to >= range.from
  );
};

/**
 * Moves `previous`'s time onto `date`. With no previous time, or one the day doesn't offer, the
 * time is left to be picked (`pending`) instead of being guessed.
 */
const carryTime = (
  date: Date,
  slots: string[] | undefined,
  previous: Date | null | undefined,
  previousPending: boolean | undefined,
): { date: Date; pending: boolean } => {
  const time = timeOf(previous, previousPending);
  if (!time || (slots?.length && !slots.includes(time))) {
    return { date: combineDateTime(date, "00:00"), pending: true };
  }
  return { date: combineDateTime(date, time), pending: false };
};

/**
 * Combine a fresh calendar selection with the times to keep: each picked date reuses the matching
 * end's current time. An end without a time to reuse comes back in `pending`. Returns a `null`
 * value for an empty selection.
 */
export function combineCalendarSelection(
  selected: Date | RangeParts | null,
  isRange: boolean,
  current: Date | RangeParts | null,
  currentPending: PendingTimes,
  availableTimes: DateTimeFieldAvailableTimes,
): { value: Date | RangeParts | null; pending: PendingTimes } {
  if (isRange) {
    const range = (selected ?? {}) as RangeParts;
    if (!range.from && !range.to) return { value: null, pending: {} };
    const cur = toRangeParts(current);
    const value: RangeParts = {};
    const pending: PendingTimes = {};
    for (const end of ["from", "to"] as const) {
      const date = range[end];
      if (!date) continue;
      const carried = carryTime(
        date,
        resolveAvailableTimes(availableTimes, date),
        cur[end],
        currentPending[end],
      );
      value[end] = carried.date;
      if (carried.pending) pending[end] = true;
    }
    return { value, pending };
  }
  if (selected instanceof Date) {
    const carried = carryTime(
      selected,
      resolveAvailableTimes(availableTimes, selected),
      toSingle(current),
      currentPending.single,
    );
    return {
      value: carried.date,
      pending: carried.pending ? { single: true } : {},
    };
  }
  return { value: null, pending: {} };
}

/** The earliest end time: the start time, while both ends fall on the same day. */
export const endMinTime = (
  range: RangeParts,
  fromTime: string | null,
): string | null =>
  fromTime && range.from && (!range.to || isSameDay(range.from, range.to))
    ? fromTime
    : null;

/** Apply a new time to one end of a range, preserving the other end. */
export function applyRangeTime(
  kind: RangeEnd,
  time: string,
  current: RangeParts,
  fallbackDate: Date,
): RangeParts {
  const base = current[kind] ?? current.from ?? fallbackDate;
  const combined = combineDateTime(base, time);
  return kind === "from"
    ? { from: combined, to: current.to }
    : { from: current.from ?? combined, to: combined };
}

/**
 * Radio arrow keys select as they move, so only a pointer pick counts as a decision that may close
 * the picker or switch to the end time (WCAG 3.2.2).
 */
export class SlotPickSource {
  private byPointer = false;

  set(byPointer: boolean): void {
    this.byPointer = byPointer;
  }

  // Read once: a pick with neither a pointer nor a key event before it
  // (screen reader browse mode, voice control) must not reuse a stale value.
  take(): boolean {
    const byPointer = this.byPointer;
    this.byPointer = false;
    return byPointer;
  }
}

export const shortDateFormatter = (localeCode: string): Intl.DateTimeFormat =>
  new Intl.DateTimeFormat(localeCode, {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
  });

/** A range end's short date and time, with `EMPTY_TIME` for a time still to be picked. */
export const formatRangeEnd = (
  formatter: Intl.DateTimeFormat,
  date: Date | undefined,
  time: string | null,
): string => (date ? `${formatter.format(date)} ${time ?? EMPTY_TIME}` : "");
