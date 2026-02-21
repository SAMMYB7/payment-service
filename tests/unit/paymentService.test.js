const paymentService = require("../../src/services/paymentService");

describe("PaymentService", () => {
  test("charge creates a payment with valid inputs", async () => {
    const result = await paymentService.charge(100, "usd", "tok_visa");
    expect(result).toHaveProperty("id");
    expect(result.amount).toBe(100);
    expect(result.currency).toBe("usd");
    expect(result.status).toBe("completed");
  });

  test("charge throws for invalid amount", async () => {
    await expect(paymentService.charge(-10, "usd", "tok_visa")).rejects.toThrow(
      "Invalid amount",
    );
  });

  test("charge throws for invalid currency", async () => {
    await expect(paymentService.charge(50, "xyz", "tok_visa")).rejects.toThrow(
      "Invalid currency",
    );
  });
});
