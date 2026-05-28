import {
  chunk,
  unique,
  flatten,
  intersection,
  difference,
  zip,
  groupBy,
  shuffle,
  compact,
  last,
  first,
  range,
} from "./array";

describe("array utilities", () => {
  describe("chunk", () => {
    it("splits an array into chunks", () => {
      expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    });

    it("handles exact divisions", () => {
      expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
    });

    it("throws for non-positive chunk size", () => {
      expect(() => chunk([1, 2], 0)).toThrow("Chunk size must be positive");
    });

    it("returns empty array for empty input", () => {
      expect(chunk([], 3)).toEqual([]);
    });
  });

  describe("unique", () => {
    it("removes duplicates", () => {
      expect(unique([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
    });

    it("handles strings", () => {
      expect(unique(["a", "b", "a"])).toEqual(["a", "b"]);
    });
  });

  describe("flatten", () => {
    it("flattens one level", () => {
      expect(flatten([[1, 2], [3], 4])).toEqual([1, 2, 3, 4]);
    });

    it("handles empty arrays", () => {
      expect(flatten([])).toEqual([]);
    });
  });

  describe("intersection", () => {
    it("finds common elements", () => {
      expect(intersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
    });

    it("returns empty when no overlap", () => {
      expect(intersection([1, 2], [3, 4])).toEqual([]);
    });
  });

  describe("difference", () => {
    it("finds elements in a but not in b", () => {
      expect(difference([1, 2, 3, 4], [2, 4])).toEqual([1, 3]);
    });

    it("returns full array when no overlap", () => {
      expect(difference([1, 2], [3, 4])).toEqual([1, 2]);
    });
  });

  describe("zip", () => {
    it("zips two arrays", () => {
      expect(zip([1, 2, 3], ["a", "b", "c"])).toEqual([
        [1, "a"],
        [2, "b"],
        [3, "c"],
      ]);
    });

    it("truncates to shorter length", () => {
      expect(zip([1, 2], ["a", "b", "c"])).toEqual([
        [1, "a"],
        [2, "b"],
      ]);
    });
  });

  describe("groupBy", () => {
    it("groups by a function", () => {
      const result = groupBy([1, 2, 3, 4, 5], (n) =>
        n % 2 === 0 ? "even" : "odd"
      );
      expect(result).toEqual({ odd: [1, 3, 5], even: [2, 4] });
    });
  });

  describe("shuffle", () => {
    it("returns array with same elements", () => {
      const arr = [1, 2, 3, 4, 5];
      const shuffled = shuffle(arr);
      expect(shuffled.sort()).toEqual(arr.sort());
    });

    it("does not mutate original", () => {
      const arr = [1, 2, 3];
      const copy = [...arr];
      shuffle(arr);
      expect(arr).toEqual(copy);
    });
  });

  describe("compact", () => {
    it("removes falsy values", () => {
      expect(compact([0, 1, false, 2, "", 3, null, undefined])).toEqual([
        1, 2, 3,
      ]);
    });
  });

  describe("last", () => {
    it("returns last element", () => {
      expect(last([1, 2, 3])).toBe(3);
    });

    it("returns undefined for empty array", () => {
      expect(last([])).toBeUndefined();
    });
  });

  describe("first", () => {
    it("returns first element", () => {
      expect(first([1, 2, 3])).toBe(1);
    });

    it("returns undefined for empty array", () => {
      expect(first([])).toBeUndefined();
    });
  });

  describe("range", () => {
    it("generates a range", () => {
      expect(range(0, 5)).toEqual([0, 1, 2, 3, 4]);
    });

    it("supports custom step", () => {
      expect(range(0, 10, 3)).toEqual([0, 3, 6, 9]);
    });

    it("throws for non-positive step", () => {
      expect(() => range(0, 5, 0)).toThrow("Step must be positive");
    });
  });
});
