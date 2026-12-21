import {
  applyRangeTime,
  combineCalendarSelection,
  formatRangeEnd,
  emittableValue,
  isDaySelectable,
  isTimeOffered,
  resolveAvailableTimes,
  shortDateFormatter,
  sameValue,
  SlotPickSource,
  toCalendarValue,
} from "./date-time-field.util";

describe("date-time-field util", () => {
  describe("isDaySelectable", () => {
    const day = new Date(2026, 4, 14);
    const none = {
      disabledMatchers: [],
      availableDays: undefined,
      unavailableDays: undefined,
    };

    it("allows any day without constraints", () => {
      expect(isDaySelectable(day, none)).toBe(true);
    });

    it("applies the matchers", () => {
      expect(
        isDaySelectable(day, {
          ...none,
          disabledMatchers: [{ before: new Date(2026, 4, 15) }],
        }),
      ).toBe(false);
    });

    it("applies availableDays as an array or a predicate", () => {
      expect(
        isDaySelectable(day, {
          ...none,
          availableDays: [new Date(2026, 4, 15)],
        }),
      ).toBe(false);
      expect(isDaySelectable(day, { ...none, availableDays: () => true })).toBe(
        true,
      );
    });

    it("lets unavailableDays win", () => {
      expect(
        isDaySelectable(day, {
          ...none,
          availableDays: () => true,
          unavailableDays: [new Date(2026, 4, 14, 12, 0)],
        }),
      ).toBe(false);
    });
  });

  describe("applyRangeTime before any date", () => {
    it("leaves the start time to be picked when the end time comes first", () => {
      const today = new Date(2026, 4, 14);
      const next = applyRangeTime("to", "14:00", {}, {}, {}, today);
      expect(next.pending).toEqual({ to: false, from: true });
      expect(next.borrowed).toEqual({ from: true, to: true });
      expect(emittableValue(next.value, next.pending, next.borrowed)).toBe(
        undefined,
      );
    });
  });

  describe("sameValue", () => {
    it("treats a date and a range as different", () => {
      const a = new Date(2026, 4, 14, 10);
      expect(sameValue(a, { from: a, to: null })).toBe(false);
      expect(sameValue({ from: a, to: null }, a)).toBe(false);
    });

    it("compares dates and range ends by time", () => {
      const a = new Date(2026, 4, 14, 10);
      expect(sameValue(a, new Date(a))).toBe(true);
      expect(sameValue(a, null)).toBe(false);
      expect(sameValue(null, null)).toBe(true);
      expect(
        sameValue({ from: a, to: null }, { from: new Date(a), to: null }),
      ).toBe(true);
      expect(sameValue({ from: a, to: null }, { from: a, to: a })).toBe(false);
    });
  });

  describe("toCalendarValue", () => {
    it("passes a range on only once it has a start", () => {
      const from = new Date(2026, 4, 14);
      expect(toCalendarValue({})).toBeNull();
      expect(toCalendarValue({ from })).toEqual({ from, to: undefined });
      expect(toCalendarValue(from)).toBe(from);
      expect(toCalendarValue(null)).toBeNull();
    });
  });

  describe("resolveAvailableTimes", () => {
    const day = new Date(2026, 4, 14);
    const perDay = (d: Date) => [`${d.getDate()}:00`];

    it.each([
      {
        name: "no slots when unset",
        times: undefined,
        date: day,
        slots: undefined,
      },
      {
        name: "a static list as is",
        times: ["09:00", "09:30"],
        date: day,
        slots: ["09:00", "09:30"],
      },
      { name: "an empty list as no times", times: [], date: day, slots: [] },
      {
        name: "a function for the given day",
        times: perDay,
        date: day,
        slots: ["14:00"],
      },
    ])("resolves $name", ({ times, date, slots }) => {
      expect(resolveAvailableTimes(times, date)).toEqual(slots);
    });

    it("asks a function for today when there is no day", () => {
      expect(resolveAvailableTimes(perDay, null)).toEqual([
        `${new Date().getDate()}:00`,
      ]);
    });
  });

  describe("isTimeOffered", () => {
    const day = new Date(2026, 4, 14);

    it("offers every time without slots", () => {
      expect(isTimeOffered(undefined, day, "13:17")).toBe(true);
    });

    it("offers no time on a day with an empty slot list", () => {
      expect(isTimeOffered([], day, "10:00")).toBe(false);
    });

    it("compares normalised times", () => {
      expect(isTimeOffered(["09:30"], day, "9:30")).toBe(true);
      expect(isTimeOffered(["09:30"], day, "9:31")).toBe(false);
    });

    it("resolves per-day slots", () => {
      const slots = (d: Date) => (d.getDate() === 14 ? ["10:00"] : []);
      expect(isTimeOffered(slots, day, "10:00")).toBe(true);
      expect(isTimeOffered(slots, day, "11:00")).toBe(false);
    });
  });

  describe("emittableValue", () => {
    const from = new Date(2026, 4, 14, 14);

    it("emits nothing while the start is missing its time", () => {
      expect(emittableValue({ from }, { from: true })).toBeUndefined();
      expect(emittableValue(from, { single: true })).toBeUndefined();
    });

    it("emits the start with no end until the end has a time", () => {
      expect(emittableValue({ from }, {})).toEqual({ from, to: null });
      expect(
        emittableValue({ from, to: new Date(2026, 4, 15) }, { to: true }),
      ).toEqual({ from, to: null });
    });

    it("leaves out an end before the start", () => {
      expect(
        emittableValue({ from, to: new Date(2026, 4, 14, 10) }, {}),
      ).toEqual({ from, to: null });
    });

    it("emits a range that starts and ends at the same moment", () => {
      expect(emittableValue({ from, to: new Date(from) }, {})).toEqual({
        from,
        to: from,
      });
    });
  });

  describe("end time before the start", () => {
    const day = new Date(2026, 4, 14);
    const range = {
      from: new Date(2026, 4, 14, 10),
      to: new Date(2026, 4, 14, 11, 30),
    };

    it("leaves the end time to be picked when the start moves past it", () => {
      const next = applyRangeTime("from", "15:30", range, {}, {}, day);
      expect(next.value.from!.getHours()).toBe(15);
      expect(next.pending).toEqual({ from: false, to: true });
    });

    it("keeps the end time when the start stays before it", () => {
      const next = applyRangeTime("from", "11:00", range, {}, {}, day);
      expect(next.pending).toEqual({ from: false });
    });

    it("guards against a carried end time before the start", () => {
      const next = combineCalendarSelection(
        { from: day, to: day },
        true,
        { from: new Date(2026, 4, 1, 14), to: new Date(2026, 4, 3, 10) },
        {},
        {},
        undefined,
      );
      expect(next.pending).toEqual({ to: true });
    });
  });

  it("formats a range end with a placeholder for a missing time", () => {
    const formatter = shortDateFormatter("et-EE");
    expect(formatRangeEnd(formatter, undefined, null)).toBe("");
    expect(formatRangeEnd(formatter, new Date(2026, 4, 14), null)).toBe(
      "14.05.26 --:--",
    );
  });

  it("reports a pointer pick once", () => {
    const source = new SlotPickSource();
    source.set(true);
    expect(source.take()).toBe(true);
    expect(source.take()).toBe(false);
  });
});
