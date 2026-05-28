import {
  isEmail,
  isURL,
  isUUID,
  isIPv4,
  isHexColor,
  isStrongPassword,
  isCreditCard,
  isPhoneNumber,
  isAlphanumeric,
  isJSON,
  isBase64,
  isNumeric,
} from "./validation";

describe("validation utilities", () => {
  describe("isEmail", () => {
    it("validates correct emails", () => {
      expect(isEmail("user@example.com")).toBe(true);
      expect(isEmail("test.name+tag@domain.co")).toBe(true);
    });

    it("rejects invalid emails", () => {
      expect(isEmail("notanemail")).toBe(false);
      expect(isEmail("@domain.com")).toBe(false);
      expect(isEmail("user@")).toBe(false);
      expect(isEmail("user @domain.com")).toBe(false);
    });
  });

  describe("isURL", () => {
    it("validates HTTP/HTTPS URLs", () => {
      expect(isURL("https://example.com")).toBe(true);
      expect(isURL("http://localhost:3000")).toBe(true);
    });

    it("rejects non-HTTP URLs and invalid strings", () => {
      expect(isURL("ftp://files.example.com")).toBe(false);
      expect(isURL("not a url")).toBe(false);
      expect(isURL("")).toBe(false);
    });
  });

  describe("isUUID", () => {
    it("validates UUIDs", () => {
      expect(isUUID("550e8400-e29b-41d4-a716-446655440000")).toBe(true);
    });

    it("rejects invalid UUIDs", () => {
      expect(isUUID("not-a-uuid")).toBe(false);
      expect(isUUID("550e8400-e29b-61d4-a716-446655440000")).toBe(false);
    });
  });

  describe("isIPv4", () => {
    it("validates IPv4 addresses", () => {
      expect(isIPv4("192.168.1.1")).toBe(true);
      expect(isIPv4("0.0.0.0")).toBe(true);
      expect(isIPv4("255.255.255.255")).toBe(true);
    });

    it("rejects invalid IPv4 addresses", () => {
      expect(isIPv4("256.1.1.1")).toBe(false);
      expect(isIPv4("1.2.3")).toBe(false);
      expect(isIPv4("1.2.3.4.5")).toBe(false);
      expect(isIPv4("01.02.03.04")).toBe(false);
    });
  });

  describe("isHexColor", () => {
    it("validates hex colors", () => {
      expect(isHexColor("#fff")).toBe(true);
      expect(isHexColor("#FF00AA")).toBe(true);
      expect(isHexColor("#abc")).toBe(true);
    });

    it("rejects invalid hex colors", () => {
      expect(isHexColor("fff")).toBe(false);
      expect(isHexColor("#ffff")).toBe(false);
      expect(isHexColor("#gggggg")).toBe(false);
    });
  });

  describe("isStrongPassword", () => {
    it("validates strong passwords", () => {
      expect(isStrongPassword("Str0ng!Pass")).toBe(true);
    });

    it("rejects weak passwords", () => {
      expect(isStrongPassword("short")).toBe(false);
      expect(isStrongPassword("alllowercase1!")).toBe(false);
      expect(isStrongPassword("ALLUPPERCASE1!")).toBe(false);
      expect(isStrongPassword("NoDigits!!")).toBe(false);
      expect(isStrongPassword("NoSpecial1a")).toBe(false);
    });
  });

  describe("isCreditCard", () => {
    it("validates valid card numbers (Luhn)", () => {
      expect(isCreditCard("4532015112830366")).toBe(true);
      expect(isCreditCard("4532-0151-1283-0366")).toBe(true);
    });

    it("rejects invalid card numbers", () => {
      expect(isCreditCard("1234567890123456")).toBe(false);
      expect(isCreditCard("123")).toBe(false);
      expect(isCreditCard("abcdefghijklmnop")).toBe(false);
    });
  });

  describe("isPhoneNumber", () => {
    it("validates phone numbers", () => {
      expect(isPhoneNumber("+1 (555) 123-4567")).toBe(true);
      expect(isPhoneNumber("5551234567")).toBe(true);
    });

    it("rejects invalid phone numbers", () => {
      expect(isPhoneNumber("123")).toBe(false);
      expect(isPhoneNumber("")).toBe(false);
    });
  });

  describe("isAlphanumeric", () => {
    it("validates alphanumeric strings", () => {
      expect(isAlphanumeric("abc123")).toBe(true);
      expect(isAlphanumeric("ABC")).toBe(true);
    });

    it("rejects non-alphanumeric strings", () => {
      expect(isAlphanumeric("hello world")).toBe(false);
      expect(isAlphanumeric("test!")).toBe(false);
      expect(isAlphanumeric("")).toBe(false);
    });
  });

  describe("isJSON", () => {
    it("validates JSON strings", () => {
      expect(isJSON('{"key":"value"}')).toBe(true);
      expect(isJSON("[1,2,3]")).toBe(true);
      expect(isJSON('"hello"')).toBe(true);
      expect(isJSON("null")).toBe(true);
    });

    it("rejects invalid JSON", () => {
      expect(isJSON("{invalid}")).toBe(false);
      expect(isJSON("")).toBe(false);
    });
  });

  describe("isBase64", () => {
    it("validates base64 strings", () => {
      expect(isBase64("SGVsbG8=")).toBe(true);
      expect(isBase64("dGVzdA==")).toBe(true);
    });

    it("rejects invalid base64", () => {
      expect(isBase64("")).toBe(false);
      expect(isBase64("not base64!")).toBe(false);
    });
  });

  describe("isNumeric", () => {
    it("validates numeric strings", () => {
      expect(isNumeric("42")).toBe(true);
      expect(isNumeric("3.14")).toBe(true);
      expect(isNumeric("-7")).toBe(true);
    });

    it("rejects non-numeric strings", () => {
      expect(isNumeric("hello")).toBe(false);
      expect(isNumeric("")).toBe(false);
      expect(isNumeric("Infinity")).toBe(false);
    });
  });
});
