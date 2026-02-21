// Minimal Stripe client stub
exports.createCharge = async (amount, currency, source) => {
  // Simulates a Stripe charge call
  return {
    id: "ch_" + Date.now(),
    amount,
    currency,
    source,
    status: "succeeded",
  };
};

exports.createRefund = async (chargeId) => {
  return {
    id: "re_" + Date.now(),
    chargeId,
    status: "succeeded",
  };
};
