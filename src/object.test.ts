import {
  deepClone,
  deepMerge,
  pick,
  omit,
  get,
  set,
  isEmpty,
  has,
  invert,
  flattenObject,
} from "./object";

describe("object utilities", () => {
  describe("deepClone", () => {
    it("clones primitive values", () => {
      expect(deepClone(42)).toBe(42);
      expect(deepClone("hello")).toBe("hello");
      expect(deepClone(null)).toBe(null);
    });

    it("clones nested objects", () => {
      const obj = { a: { b: { c: 1 } } };
      const clone = deepClone(obj);
      expect(clone).toEqual(obj);
      clone.a.b.c = 2;
      expect(obj.a.b.c).toBe(1);
    });

    it("clones arrays", () => {
      const arr = [1, [2, 3], [4]];
      const clone = deepClone(arr);
      expect(clone).toEqual(arr);
      (clone[1] as number[])[0] = 99;
      expect((arr[1] as number[])[0]).toBe(2);
    });

    it("clones Date objects", () => {
      const date = new Date(2024, 0, 1);
      const clone = deepClone(date);
      expect(clone).toEqual(date);
      expect(clone).not.toBe(date);
    });
  });

  describe("deepMerge", () => {
    it("merges flat objects", () => {
      const result = deepMerge({ a: 1, b: 0 }, { b: 2 });
      expect(result).toEqual({ a: 1, b: 2 });
    });

    it("deeply merges nested objects", () => {
      const target = { a: { x: 1, y: 2 } } as Record<string, unknown>;
      const source = { a: { y: 3, z: 4 } } as Record<string, unknown>;
      const result = deepMerge(target, source);
      expect(result).toEqual({ a: { x: 1, y: 3, z: 4 } });
    });

    it("overwrites arrays instead of merging them", () => {
      const target = { a: [1, 2] };
      const source = { a: [3, 4, 5] };
      const result = deepMerge(target, source);
      expect(result).toEqual({ a: [3, 4, 5] });
    });

    it("does not mutate original", () => {
      const target = { a: 1 };
      deepMerge(target, { b: 2 } as Record<string, unknown>);
      expect(target).toEqual({ a: 1 });
    });
  });

  describe("pick", () => {
    it("picks specified keys", () => {
      const obj = { a: 1, b: 2, c: 3 };
      expect(pick(obj, ["a", "c"])).toEqual({ a: 1, c: 3 });
    });

    it("ignores non-existent keys", () => {
      const obj = { a: 1 };
      expect(pick(obj, ["a", "b" as keyof typeof obj])).toEqual({ a: 1 });
    });
  });

  describe("omit", () => {
    it("omits specified keys", () => {
      const obj = { a: 1, b: 2, c: 3 };
      expect(omit(obj, ["b"])).toEqual({ a: 1, c: 3 });
    });
  });

  describe("get", () => {
    const obj = { a: { b: { c: 42 } }, arr: [1, 2, 3] };

    it("gets nested value by path", () => {
      expect(get(obj, "a.b.c")).toBe(42);
    });

    it("returns default for missing path", () => {
      expect(get(obj, "a.b.d", "default")).toBe("default");
    });

    it("supports array index notation", () => {
      expect(get(obj, "arr[1]")).toBe(2);
    });

    it("returns default when intermediate is null", () => {
      expect(get({ a: null } as unknown as Record<string, unknown>, "a.b", "fallback")).toBe("fallback");
    });
  });

  describe("set", () => {
    it("sets a nested value", () => {
      const obj: Record<string, unknown> = {};
      set(obj, "a.b.c", 42);
      expect(obj).toEqual({ a: { b: { c: 42 } } });
    });

    it("sets array index", () => {
      const obj: Record<string, unknown> = {};
      set(obj, "arr[0]", "hello");
      expect(obj).toEqual({ arr: ["hello"] });
    });

    it("overwrites existing values", () => {
      const obj = { a: { b: 1 } } as Record<string, unknown>;
      set(obj, "a.b", 2);
      expect(get(obj, "a.b")).toBe(2);
    });
  });

  describe("isEmpty", () => {
    it("returns true for empty object", () => {
      expect(isEmpty({})).toBe(true);
    });

    it("returns false for non-empty object", () => {
      expect(isEmpty({ a: 1 })).toBe(false);
    });
  });

  describe("has", () => {
    const obj = { a: { b: { c: 1 } } };

    it("returns true for existing path", () => {
      expect(has(obj, "a.b.c")).toBe(true);
    });

    it("returns false for missing path", () => {
      expect(has(obj, "a.b.d")).toBe(false);
    });

    it("returns false when intermediate is not an object", () => {
      expect(has({ a: 42 } as unknown as Record<string, unknown>, "a.b")).toBe(false);
    });

    it("handles null intermediate", () => {
      expect(has({ a: null } as unknown as Record<string, unknown>, "a.b")).toBe(false);
    });
  });

  describe("invert", () => {
    it("swaps keys and values", () => {
      expect(invert({ a: "1", b: "2" })).toEqual({ "1": "a", "2": "b" });
    });
  });

  describe("flattenObject", () => {
    it("flattens nested objects", () => {
      const obj = { a: { b: 1, c: { d: 2 } } };
      expect(flattenObject(obj)).toEqual({ "a.b": 1, "a.c.d": 2 });
    });

    it("handles flat objects", () => {
      expect(flattenObject({ a: 1, b: 2 })).toEqual({ a: 1, b: 2 });
    });

    it("uses custom separator", () => {
      const obj = { a: { b: 1 } };
      expect(flattenObject(obj, "", "/")).toEqual({ "a/b": 1 });
    });

    it("preserves arrays and dates", () => {
      const date = new Date(2024, 0, 1);
      const obj = { a: [1, 2], b: date };
      const result = flattenObject(obj);
      expect(result.a).toEqual([1, 2]);
      expect(result.b).toBe(date);
    });
  });
});
