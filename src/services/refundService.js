const paymentService = require("./paymentService");

const refunds = [];

exports.refund = async (paymentId) => {
  const payment = paymentService.getPayment(paymentId);
  if (!payment) {
    throw new Error("Payment not found");
  }
  if (payment.status === "refunded") {
    throw new Error("Payment already refunded");
  }

  const refund = {
    id: "ref_" + (refunds.length + 1),
    paymentId,
    amount: payment.amount,
    status: "refunded",
    createdAt: new Date().toISOString(),
  };

  payment.status = "refunded";
  refunds.push(refund);
  return refund;
};
