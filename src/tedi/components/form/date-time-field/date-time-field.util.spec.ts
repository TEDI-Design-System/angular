import {
  formatRangeEnd,
  isComplete,
  isDaySelectable,
  isTimeOffered,
  shortDateFormatter,
  SlotPickSource,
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

  describe("isTimeOffered", () => {
    const day = new Date(2026, 4, 14);

    it("offers every time without slots", () => {
      expect(isTimeOffered(undefined, day, "13:17")).toBe(true);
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

  describe("isComplete", () => {
    it("rejects a range that ends before it starts", () => {
      expect(
        isComplete(
          { from: new Date(2026, 4, 14, 14), to: new Date(2026, 4, 14, 10) },
          {},
        ),
      ).toBe(false);
    });

    it("accepts a range that starts and ends at the same moment", () => {
      const at = new Date(2026, 4, 14, 10);
      expect(isComplete({ from: at, to: new Date(at) }, {})).toBe(true);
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
