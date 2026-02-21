const paymentService = require("../../src/services/paymentService");
const refundService = require("../../src/services/refundService");

describe("Payment Flow Integration", () => {
  test("charge and then refund a payment", async () => {
    const payment = await paymentService.charge(250, "usd", "tok_visa");
    expect(payment.status).toBe("completed");

    const refund = await refundService.refund(payment.id);
    expect(refund.status).toBe("refunded");
    expect(refund.paymentId).toBe(payment.id);
  });

  test("refund throws for non-existent payment", async () => {
    await expect(refundService.refund("pay_999")).rejects.toThrow(
      "Payment not found",
    );
  });
});
