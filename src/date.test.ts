import {
  formatDate,
  addDays,
  addMonths,
  addYears,
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  isLeapYear,
  getDaysInMonth,
  startOfDay,
  endOfDay,
  isWeekend,
  getQuarter,
  isBefore,
  isAfter,
  isSameDay,
} from "./date";

describe("date utilities", () => {
  const jan1 = new Date(2024, 0, 1, 12, 30, 45);
  const feb15 = new Date(2024, 1, 15, 8, 0, 0);

  describe("formatDate", () => {
    it("formats YYYY-MM-DD", () => {
      expect(formatDate(jan1, "YYYY-MM-DD")).toBe("2024-01-01");
    });

    it("formats full datetime", () => {
      expect(formatDate(jan1, "YYYY-MM-DD HH:mm:ss")).toBe("2024-01-01 12:30:45");
    });

    it("formats only time", () => {
      expect(formatDate(jan1, "HH:mm")).toBe("12:30");
    });
  });

  describe("addDays", () => {
    it("adds positive days", () => {
      const result = addDays(jan1, 10);
      expect(result.getDate()).toBe(11);
    });

    it("subtracts days with negative value", () => {
      const result = addDays(feb15, -15);
      expect(result.getMonth()).toBe(0);
      expect(result.getDate()).toBe(31);
    });

    it("does not mutate the original date", () => {
      const original = new Date(jan1);
      addDays(jan1, 5);
      expect(jan1.getTime()).toBe(original.getTime());
    });
  });

  describe("addMonths", () => {
    it("adds months", () => {
      const result = addMonths(jan1, 3);
      expect(result.getMonth()).toBe(3);
    });

    it("wraps to next year", () => {
      const result = addMonths(jan1, 13);
      expect(result.getFullYear()).toBe(2025);
      expect(result.getMonth()).toBe(1);
    });
  });

  describe("addYears", () => {
    it("adds years", () => {
      const result = addYears(jan1, 2);
      expect(result.getFullYear()).toBe(2026);
    });

    it("subtracts years with negative value", () => {
      const result = addYears(jan1, -1);
      expect(result.getFullYear()).toBe(2023);
    });
  });

  describe("differenceInDays", () => {
    it("computes positive difference", () => {
      const a = new Date(2024, 0, 11, 12, 0, 0);
      const b = new Date(2024, 0, 1, 12, 0, 0);
      expect(differenceInDays(a, b)).toBe(10);
    });

    it("computes negative difference", () => {
      const a = new Date(2024, 0, 1, 12, 0, 0);
      const b = new Date(2024, 0, 11, 12, 0, 0);
      expect(differenceInDays(a, b)).toBe(-10);
    });
  });

  describe("differenceInHours", () => {
    it("computes hours between dates", () => {
      const a = new Date(2024, 0, 1, 10, 0, 0);
      const b = new Date(2024, 0, 1, 7, 0, 0);
      expect(differenceInHours(a, b)).toBe(3);
    });
  });

  describe("differenceInMinutes", () => {
    it("computes minutes between dates", () => {
      const a = new Date(2024, 0, 1, 10, 30, 0);
      const b = new Date(2024, 0, 1, 10, 0, 0);
      expect(differenceInMinutes(a, b)).toBe(30);
    });
  });

  describe("isLeapYear", () => {
    it("returns true for divisible by 4", () => {
      expect(isLeapYear(2024)).toBe(true);
    });

    it("returns false for century years not divisible by 400", () => {
      expect(isLeapYear(1900)).toBe(false);
    });

    it("returns true for 2000", () => {
      expect(isLeapYear(2000)).toBe(true);
    });

    it("returns false for non-leap year", () => {
      expect(isLeapYear(2023)).toBe(false);
    });
  });

  describe("getDaysInMonth", () => {
    it("returns 31 for January", () => {
      expect(getDaysInMonth(2024, 0)).toBe(31);
    });

    it("returns 29 for Feb in leap year", () => {
      expect(getDaysInMonth(2024, 1)).toBe(29);
    });

    it("returns 28 for Feb in non-leap year", () => {
      expect(getDaysInMonth(2023, 1)).toBe(28);
    });
  });

  describe("startOfDay", () => {
    it("sets time to midnight", () => {
      const result = startOfDay(jan1);
      expect(result.getHours()).toBe(0);
      expect(result.getMinutes()).toBe(0);
      expect(result.getSeconds()).toBe(0);
      expect(result.getMilliseconds()).toBe(0);
    });
  });

  describe("endOfDay", () => {
    it("sets time to 23:59:59.999", () => {
      const result = endOfDay(jan1);
      expect(result.getHours()).toBe(23);
      expect(result.getMinutes()).toBe(59);
      expect(result.getSeconds()).toBe(59);
      expect(result.getMilliseconds()).toBe(999);
    });
  });

  describe("isWeekend", () => {
    it("returns true for Saturday", () => {
      expect(isWeekend(new Date(2024, 0, 6))).toBe(true);
    });

    it("returns true for Sunday", () => {
      expect(isWeekend(new Date(2024, 0, 7))).toBe(true);
    });

    it("returns false for Monday", () => {
      expect(isWeekend(new Date(2024, 0, 1))).toBe(false);
    });
  });

  describe("getQuarter", () => {
    it("returns 1 for January", () => {
      expect(getQuarter(new Date(2024, 0, 1))).toBe(1);
    });

    it("returns 2 for April", () => {
      expect(getQuarter(new Date(2024, 3, 1))).toBe(2);
    });

    it("returns 4 for December", () => {
      expect(getQuarter(new Date(2024, 11, 1))).toBe(4);
    });
  });

  describe("isBefore", () => {
    it("returns true when a is before b", () => {
      expect(isBefore(jan1, feb15)).toBe(true);
    });

    it("returns false when a is after b", () => {
      expect(isBefore(feb15, jan1)).toBe(false);
    });
  });

  describe("isAfter", () => {
    it("returns true when a is after b", () => {
      expect(isAfter(feb15, jan1)).toBe(true);
    });

    it("returns false when a is before b", () => {
      expect(isAfter(jan1, feb15)).toBe(false);
    });
  });

  describe("isSameDay", () => {
    it("returns true for same day different times", () => {
      const a = new Date(2024, 0, 1, 10, 0);
      const b = new Date(2024, 0, 1, 22, 0);
      expect(isSameDay(a, b)).toBe(true);
    });

    it("returns false for different days", () => {
      expect(isSameDay(jan1, feb15)).toBe(false);
    });
  });
});
