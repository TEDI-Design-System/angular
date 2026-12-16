import { DateRange, isSameDay } from "../../../utils/date.util";
import { matchAny, Matcher } from "../../../utils/matchers.util";
import type { DayAvailabilityInput } from "../../content/calendar/types";

export type DateTimeFieldAvailableTimes =
  string[] | ((date: Date) => string[]) | undefined;

export type RangeParts = { from?: Date; to?: Date };
/** A range value: `to` stays `null` until the end has both a date and a time. */
export type DateTimeRange = { from: Date; to: Date | null };
/** What the picker holds; an end may still be waiting for its time (see `PendingTimes`). */
export type DateTimeDraft = Date | RangeParts | null;
export type RangeEnd = "from" | "to";
export type {
  DayAvailabilityInput,
  MonthPredicate,
  YearPredicate,
} from "../../content/calendar/types";

export const toSingle = (value: unknown): Date | null =>
  value instanceof Date ? value : null;

export const toRangeParts = (
  value: Date | RangeParts | null | undefined,
): RangeParts => (!value || value instanceof Date ? {} : value);

export const toDraft = (
  value: Date | DateTimeRange | null | undefined,
): DateTimeDraft =>
  !value || value instanceof Date
    ? (value ?? null)
    : { from: value.from, to: value.to ?? undefined };

/**
 * Ends whose date wasn't picked in the calendar: a time picked before any date lands on today, and
 * an end time picked before the end date lands on the start day.
 */
export type BorrowedDates = Partial<Record<"single" | RangeEnd, boolean>>;
export type DayCheck = (date: Date) => boolean;

// A borrowed today the day constraints rule out can't be emitted or shown as picked.
const isHeld = (
  date: Date | undefined,
  borrowed: boolean | undefined,
  isAllowed: DayCheck,
): boolean => !!date && !!borrowed && !isAllowed(date);

/** The calendar's value for `draft`: only the dates picked in the calendar, or a borrowed today it allows. */
export const toCalendarValue = (
  draft: DateTimeDraft,
  borrowed: BorrowedDates = {},
  isAllowed: DayCheck = () => true,
): Date | DateRange | null => {
  if (!draft) return null;
  if (draft instanceof Date) {
    return isHeld(draft, borrowed.single, isAllowed) ? null : draft;
  }
  if (!draft.from || isHeld(draft.from, borrowed.from, isAllowed)) return null;
  return { from: draft.from, to: borrowed.to ? undefined : draft.to };
};

/** Whether two values hold the same dates and times. */
export const sameValue = (
  a: Date | DateTimeRange | null,
  b: Date | DateTimeRange | null,
): boolean => {
  const time = (d: unknown) => (d instanceof Date ? d.getTime() : null);
  if (!a || !b) return a === b;
  if (a instanceof Date || b instanceof Date) return time(a) === time(b);
  return time(a.from) === time(b.from) && time(a.to) === time(b.to);
};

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

/** Whether `time` is one of the slots `date` offers; always `true` when `availableTimes` is unset. */
export const isTimeOffered = (
  availableTimes: DateTimeFieldAvailableTimes,
  date: Date,
  time: string,
): boolean => {
  const slots = resolveAvailableTimes(availableTimes, date);
  if (!slots) return true;
  const normalised = getTimeOf(combineDateTime(date, time));
  return slots.some(
    (slot) => getTimeOf(combineDateTime(date, slot)) === normalised,
  );
};

/** Ends whose date is picked but whose time isn't yet. */
export type PendingTimes = Partial<Record<"single" | RangeEnd, boolean>>;

/** `date`'s time, or `null` while there is no date or its time is still to be picked. */
export const timeOf = (
  date: Date | null | undefined,
  pending?: boolean,
): string | null => (date && !pending ? getTimeOf(date) : null);

const endsBeforeStart = (range: RangeParts): boolean =>
  !!range.from && !!range.to && range.to < range.from;

/**
 * The value to emit for `draft`, or `undefined` while there is nothing to emit: a single date or
 * a range start still missing its time, or held on a today the day constraints rule out. A range
 * emits once its start is set; `to` stays `null` until the end has a time and doesn't fall before
 * the start.
 */
export const emittableValue = (
  draft: DateTimeDraft,
  pending: PendingTimes,
  borrowed: BorrowedDates = {},
  isAllowed: DayCheck = () => true,
): Date | DateTimeRange | null | undefined => {
  if (!draft) return null;
  if (draft instanceof Date) {
    return pending.single || isHeld(draft, borrowed.single, isAllowed)
      ? undefined
      : draft;
  }
  if (
    !draft.from ||
    pending.from ||
    isHeld(draft.from, borrowed.from, isAllowed)
  ) {
    return undefined;
  }
  const to =
    draft.to && !pending.to && !endsBeforeStart(draft) ? draft.to : null;
  return { from: draft.from, to };
};

export interface DraftUpdate<T = DateTimeDraft> {
  value: T;
  pending: PendingTimes;
  borrowed: BorrowedDates;
}

// An end time left before the start is shown as still to be picked instead of being kept.
const withEndCheck = (
  range: RangeParts,
  pending: PendingTimes,
  borrowed: BorrowedDates,
): DraftUpdate<RangeParts> => ({
  value: range,
  pending:
    !pending.from && !pending.to && endsBeforeStart(range)
      ? { ...pending, to: true }
      : pending,
  borrowed,
});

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
  if (!time || (slots && !slots.includes(time))) {
    return { date: combineDateTime(date, "00:00"), pending: true };
  }
  return { date: combineDateTime(date, time), pending: false };
};

function combineRangeSelection(
  range: RangeParts,
  current: RangeParts,
  currentPending: PendingTimes,
  currentBorrowed: BorrowedDates,
  availableTimes: DateTimeFieldAvailableTimes,
): DraftUpdate<RangeParts | null> {
  if (!range.from && !range.to) {
    return { value: null, pending: {}, borrowed: {} };
  }
  const value: RangeParts = {};
  const pending: PendingTimes = {};
  const borrowed: BorrowedDates = {};
  const carryOnto = (end: RangeEnd, date: Date) => {
    const carried = carryTime(
      date,
      resolveAvailableTimes(availableTimes, date),
      current[end],
      currentPending[end],
    );
    value[end] = carried.date;
    if (carried.pending) pending[end] = true;
  };
  if (range.from) carryOnto("from", range.from);
  if (range.to) {
    carryOnto("to", range.to);
  } else if (value.from && current.to && currentBorrowed.to) {
    carryOnto("to", value.from);
    borrowed.to = true;
  }
  return withEndCheck(value, pending, borrowed);
}

/**
 * Combine a fresh calendar selection with the times to keep: each picked date reuses the matching
 * end's current time, and an end time picked before the end date keeps following the start. An end
 * without a time to reuse comes back in `pending`. Returns a `null` value for an empty selection.
 */
export function combineCalendarSelection(
  selected: Date | RangeParts | null,
  isRange: boolean,
  current: Date | RangeParts | null,
  currentPending: PendingTimes,
  currentBorrowed: BorrowedDates,
  availableTimes: DateTimeFieldAvailableTimes,
): DraftUpdate<Date | RangeParts | null> {
  if (isRange) {
    return combineRangeSelection(
      (selected ?? {}) as RangeParts,
      toRangeParts(current),
      currentPending,
      currentBorrowed,
      availableTimes,
    );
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
      borrowed: {},
    };
  }
  return { value: null, pending: {}, borrowed: {} };
}

/** The earliest end time: the start time, while both ends fall on the same day. */
export const endMinTime = (
  range: RangeParts,
  fromTime: string | null,
): string | null =>
  fromTime && range.from && (!range.to || isSameDay(range.from, range.to))
    ? fromTime
    : null;

/**
 * Apply a new time to one end of a range, preserving the other end. Before any date the time lands
 * on `fallbackDate`; an end time picked first leaves the start time still to be picked.
 */
export function applyRangeTime(
  kind: RangeEnd,
  time: string,
  current: RangeParts,
  currentPending: PendingTimes,
  currentBorrowed: BorrowedDates,
  fallbackDate: Date,
): DraftUpdate<RangeParts> {
  const pending: PendingTimes = { ...currentPending, [kind]: false };
  const borrowed: BorrowedDates = { ...currentBorrowed };
  const from = current.from;
  if (!from) {
    borrowed.from = true;
    if (kind === "from") {
      return withEndCheck(
        { from: combineDateTime(fallbackDate, time) },
        pending,
        borrowed,
      );
    }
    pending.from = true;
    borrowed.to = true;
    return withEndCheck(
      {
        from: combineDateTime(fallbackDate, "00:00"),
        to: combineDateTime(fallbackDate, time),
      },
      pending,
      borrowed,
    );
  }
  if (kind === "from") {
    return withEndCheck(
      { from: combineDateTime(from, time), to: current.to },
      pending,
      borrowed,
    );
  }
  if (!current.to) borrowed.to = true;
  return withEndCheck(
    { from, to: combineDateTime(current.to ?? from, time) },
    pending,
    borrowed,
  );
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

/**
 * Focus for a time step whose picker had nothing to focus: the active range tab, else a native time
 * input, else `back` or the first button.
 */
export const focusTimeStepFallback = (
  container: HTMLElement,
  back: HTMLElement | null = null,
): void =>
  (
    container.querySelector<HTMLElement>(
      '[role="tab"][aria-selected="true"]',
    ) ??
    container.querySelector<HTMLElement>("input:not([type='radio'])") ??
    back ??
    container.querySelector<HTMLElement>("button")
  )?.focus();

/** The already selected slot a click lands on, which fires no `change` and so no pick. */
export const reclickedSlot = (
  event: Event,
  current: string | null,
): string | null => {
  const target = event.target as HTMLInputElement;
  return target.type === "radio" && current && target.value === current
    ? current
    : null;
};

/** The slot an Enter or Space keypress on a slot radio confirms, if any. */
export const confirmedSlot = (event: KeyboardEvent): string | null => {
  if (event.key !== "Enter" && event.key !== " ") return null;
  const target = event.target as HTMLInputElement;
  if (target.type !== "radio") return null;
  return target.value || null;
};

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
