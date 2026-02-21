const stripeClient = require("../gateway/stripeClient");
const validator = require("../utils/validator");

const payments = [];

exports.charge = async (amount, currency, source) => {
  if (!validator.isValidAmount(amount)) {
    throw new Error("Invalid amount");
  }
  if (!validator.isValidCurrency(currency)) {
    throw new Error("Invalid currency");
  }

  const payment = {
    id: "pay_" + (payments.length + 1),
    amount,
    currency,
    source,
    status: "completed",
    createdAt: new Date().toISOString(),
  };

  const gatewayResult = await stripeClient.createCharge(
    amount,
    currency,
    source,
  );
  payment.gatewayId = gatewayResult.id;

  payments.push(payment);
  return payment;
};

exports.getPayment = (paymentId) => {
  return payments.find((p) => p.id === paymentId) || null;
};
