import {
  clamp,
  lerp,
  round,
  sum,
  average,
  median,
  standardDeviation,
  factorial,
  fibonacci,
  isPrime,
  gcd,
  lcm,
  randomInt,
} from "./math";

describe("math utilities", () => {
  describe("clamp", () => {
    it("clamps value below min", () => {
      expect(clamp(-5, 0, 10)).toBe(0);
    });

    it("clamps value above max", () => {
      expect(clamp(15, 0, 10)).toBe(10);
    });

    it("returns value when in range", () => {
      expect(clamp(5, 0, 10)).toBe(5);
    });
  });

  describe("lerp", () => {
    it("returns start at t=0", () => {
      expect(lerp(0, 10, 0)).toBe(0);
    });

    it("returns end at t=1", () => {
      expect(lerp(0, 10, 1)).toBe(10);
    });

    it("returns midpoint at t=0.5", () => {
      expect(lerp(0, 10, 0.5)).toBe(5);
    });
  });

  describe("round", () => {
    it("rounds to 2 decimals", () => {
      expect(round(3.14159, 2)).toBe(3.14);
    });

    it("rounds to 0 decimals", () => {
      expect(round(3.7, 0)).toBe(4);
    });
  });

  describe("sum", () => {
    it("sums numbers", () => {
      expect(sum([1, 2, 3, 4])).toBe(10);
    });

    it("returns 0 for empty array", () => {
      expect(sum([])).toBe(0);
    });
  });

  describe("average", () => {
    it("computes average", () => {
      expect(average([2, 4, 6])).toBe(4);
    });

    it("throws for empty array", () => {
      expect(() => average([])).toThrow("Cannot compute average of empty array");
    });
  });

  describe("median", () => {
    it("returns middle value for odd-length array", () => {
      expect(median([3, 1, 2])).toBe(2);
    });

    it("returns average of two middle values for even-length array", () => {
      expect(median([4, 1, 3, 2])).toBe(2.5);
    });

    it("throws for empty array", () => {
      expect(() => median([])).toThrow("Cannot compute median of empty array");
    });
  });

  describe("standardDeviation", () => {
    it("computes standard deviation", () => {
      const result = standardDeviation([2, 4, 4, 4, 5, 5, 7, 9]);
      expect(round(result, 2)).toBe(2);
    });

    it("throws for empty array", () => {
      expect(() => standardDeviation([])).toThrow();
    });
  });

  describe("factorial", () => {
    it("returns 1 for 0", () => {
      expect(factorial(0)).toBe(1);
    });

    it("returns 1 for 1", () => {
      expect(factorial(1)).toBe(1);
    });

    it("computes 5!", () => {
      expect(factorial(5)).toBe(120);
    });

    it("throws for negative numbers", () => {
      expect(() => factorial(-1)).toThrow("Factorial is not defined for negative numbers");
    });

    it("throws for non-integers", () => {
      expect(() => factorial(1.5)).toThrow("Factorial is only defined for integers");
    });
  });

  describe("fibonacci", () => {
    it("returns 0 for n=0", () => {
      expect(fibonacci(0)).toBe(0);
    });

    it("returns 1 for n=1", () => {
      expect(fibonacci(1)).toBe(1);
    });

    it("returns 8 for n=6", () => {
      expect(fibonacci(6)).toBe(8);
    });

    it("throws for negative", () => {
      expect(() => fibonacci(-1)).toThrow();
    });

    it("throws for non-integer", () => {
      expect(() => fibonacci(1.5)).toThrow();
    });
  });

  describe("isPrime", () => {
    it("returns false for 0 and 1", () => {
      expect(isPrime(0)).toBe(false);
      expect(isPrime(1)).toBe(false);
    });

    it("returns true for 2", () => {
      expect(isPrime(2)).toBe(true);
    });

    it("returns false for 4", () => {
      expect(isPrime(4)).toBe(false);
    });

    it("returns true for 17", () => {
      expect(isPrime(17)).toBe(true);
    });

    it("returns false for 9", () => {
      expect(isPrime(9)).toBe(false);
    });
  });

  describe("gcd", () => {
    it("computes gcd of 12 and 8", () => {
      expect(gcd(12, 8)).toBe(4);
    });

    it("handles negative numbers", () => {
      expect(gcd(-12, 8)).toBe(4);
    });

    it("returns a when b is 0", () => {
      expect(gcd(7, 0)).toBe(7);
    });
  });

  describe("lcm", () => {
    it("computes lcm of 4 and 6", () => {
      expect(lcm(4, 6)).toBe(12);
    });

    it("returns 0 when either input is 0", () => {
      expect(lcm(0, 5)).toBe(0);
      expect(lcm(5, 0)).toBe(0);
    });
  });

  describe("randomInt", () => {
    it("returns value within range", () => {
      for (let i = 0; i < 50; i++) {
        const val = randomInt(1, 10);
        expect(val).toBeGreaterThanOrEqual(1);
        expect(val).toBeLessThanOrEqual(10);
        expect(Number.isInteger(val)).toBe(true);
      }
    });
  });
});
