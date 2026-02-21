const paymentService = require("../../src/services/paymentService");

describe("Payment Load Test", () => {
  test("handles multiple concurrent payments", async () => {
    const promises = Array.from({ length: 10 }, (_, i) =>
      paymentService.charge((i + 1) * 10, "usd", "tok_visa"),
    );

    const results = await Promise.all(promises);
    expect(results).toHaveLength(10);
    results.forEach((r) => {
      expect(r.status).toBe("completed");
    });
  });

  test("processes payments within acceptable time", async () => {
    const start = Date.now();
    await paymentService.charge(500, "eur", "tok_mastercard");
    const duration = Date.now() - start;
    expect(duration).toBeLessThan(1000);
  });
});
