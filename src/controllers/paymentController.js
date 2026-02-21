const paymentService = require("../services/paymentService");
const refundService = require("../services/refundService");

exports.processPayment = async (req, res) => {
  try {
    const { amount, currency, source } = req.body;
    const result = await paymentService.charge(amount, currency, source);
    res.json({ success: true, payment: result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.processRefund = async (req, res) => {
  try {
    const { paymentId } = req.body;
    const result = await refundService.refund(paymentId);
    res.json({ success: true, refund: result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
