import {
  capitalize,
  camelCase,
  snakeCase,
  kebabCase,
  truncate,
  slugify,
  countOccurrences,
  reverse,
  isPalindrome,
  padStart,
  padEnd,
} from "./string";

describe("string utilities", () => {
  describe("capitalize", () => {
    it("capitalizes the first letter", () => {
      expect(capitalize("hello")).toBe("Hello");
    });

    it("returns empty string for empty input", () => {
      expect(capitalize("")).toBe("");
    });

    it("handles already capitalized", () => {
      expect(capitalize("Hello")).toBe("Hello");
    });
  });

  describe("camelCase", () => {
    it("converts space-separated words", () => {
      expect(camelCase("hello world")).toBe("helloWorld");
    });

    it("converts hyphen-separated words", () => {
      expect(camelCase("foo-bar-baz")).toBe("fooBarBaz");
    });

    it("converts underscore-separated words", () => {
      expect(camelCase("foo_bar")).toBe("fooBar");
    });
  });

  describe("snakeCase", () => {
    it("converts camelCase to snake_case", () => {
      expect(snakeCase("helloWorld")).toBe("hello_world");
    });

    it("converts spaces to underscores", () => {
      expect(snakeCase("hello world")).toBe("hello_world");
    });

    it("converts hyphens to underscores", () => {
      expect(snakeCase("foo-bar")).toBe("foo_bar");
    });
  });

  describe("kebabCase", () => {
    it("converts camelCase to kebab-case", () => {
      expect(kebabCase("helloWorld")).toBe("hello-world");
    });

    it("converts spaces to hyphens", () => {
      expect(kebabCase("hello world")).toBe("hello-world");
    });

    it("converts underscores to hyphens", () => {
      expect(kebabCase("foo_bar")).toBe("foo-bar");
    });
  });

  describe("truncate", () => {
    it("truncates long strings", () => {
      expect(truncate("hello world", 8)).toBe("hello...");
    });

    it("returns string unchanged if within limit", () => {
      expect(truncate("hi", 10)).toBe("hi");
    });

    it("uses custom suffix", () => {
      expect(truncate("hello world", 7, "…")).toBe("hello …");
    });
  });

  describe("slugify", () => {
    it("converts to URL slug", () => {
      expect(slugify("Hello World!")).toBe("hello-world");
    });

    it("handles multiple spaces and special chars", () => {
      expect(slugify("  Some   Title!! ")).toBe("some-title");
    });

    it("handles underscores", () => {
      expect(slugify("foo_bar_baz")).toBe("foo-bar-baz");
    });
  });

  describe("countOccurrences", () => {
    it("counts occurrences", () => {
      expect(countOccurrences("abcabc", "abc")).toBe(2);
    });

    it("returns 0 for no match", () => {
      expect(countOccurrences("hello", "xyz")).toBe(0);
    });

    it("returns 0 for empty substring", () => {
      expect(countOccurrences("hello", "")).toBe(0);
    });
  });

  describe("reverse", () => {
    it("reverses a string", () => {
      expect(reverse("hello")).toBe("olleh");
    });

    it("handles empty string", () => {
      expect(reverse("")).toBe("");
    });
  });

  describe("isPalindrome", () => {
    it("detects palindromes", () => {
      expect(isPalindrome("racecar")).toBe(true);
      expect(isPalindrome("A man a plan a canal Panama")).toBe(true);
    });

    it("rejects non-palindromes", () => {
      expect(isPalindrome("hello")).toBe(false);
    });
  });

  describe("padStart", () => {
    it("pads string at the start", () => {
      expect(padStart("5", 3, "0")).toBe("005");
    });

    it("does not pad if already long enough", () => {
      expect(padStart("hello", 3)).toBe("hello");
    });
  });

  describe("padEnd", () => {
    it("pads string at the end", () => {
      expect(padEnd("5", 3, "0")).toBe("500");
    });

    it("does not pad if already long enough", () => {
      expect(padEnd("hello", 3)).toBe("hello");
    });
  });
});
