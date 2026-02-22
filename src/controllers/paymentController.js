const paymentService = require("../services/paymentService");
const refundService = require("../services/refundService");

exports.processPayment = async (req, res) => {
  try {
    const { amount, currency, source } = req.body;

    if (!amount || !currency || !source) {
      return res.status(400).json({ error: "Amount, currency, and source are required" });
    }

    const result = await paymentService.charge(amount, currency, source);
    res.json({ success: true, payment: result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.processRefund = async (req, res) => {
  try {
    const { paymentId, reason } = req.body;

    if (!paymentId) {
      return res.status(400).json({ error: "Payment ID is required" });
    }

    const result = await refundService.refund(paymentId, reason);
    res.json({ success: true, refund: result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
