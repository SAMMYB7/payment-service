const validator = require("../../src/utils/validator");

describe("Validator", () => {
  test("isValidAmount accepts positive numbers", () => {
    expect(validator.isValidAmount(100)).toBe(true);
    expect(validator.isValidAmount(0.5)).toBe(true);
  });

  test("isValidAmount rejects invalid amounts", () => {
    expect(validator.isValidAmount(-1)).toBe(false);
    expect(validator.isValidAmount(0)).toBe(false);
    expect(validator.isValidAmount("100")).toBe(false);
    expect(validator.isValidAmount(1000000)).toBe(false);
  });

  test("isValidCurrency accepts known currencies", () => {
    expect(validator.isValidCurrency("usd")).toBe(true);
    expect(validator.isValidCurrency("EUR")).toBe(true);
    expect(validator.isValidCurrency("inr")).toBe(true);
  });

  test("isValidCurrency rejects unknown currencies", () => {
    expect(validator.isValidCurrency("xyz")).toBe(false);
    expect(validator.isValidCurrency("")).toBe(false);
  });

  test("isValidEmail validates email format", () => {
    expect(validator.isValidEmail("user@example.com")).toBe(true);
    expect(validator.isValidEmail("invalid")).toBe(false);
  });
});
