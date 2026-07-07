const Payment = require('../models/paymentModel');
const { v4: uuidv4 } = require('uuid');

// GET all payments
exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find();
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch payments", details: err.message });
  }
};

// CREATE payment
exports.createPayment = async (req, res) => {
  try {
    const { orderId, amount, paymentMethod, transactionId } = req.body;

    if (!orderId || !amount || !paymentMethod) {
      return res.status(400).json({
        error: "orderId, amount, and paymentMethod are required"
      });
    }

    const txnId = transactionId || "txn-" + uuidv4();

    // Simulate payment processing
    const status = Math.random() > 0.2 ? "successful" : "failed";

    const payment = new Payment({
      transactionId: txnId,
      orderId,
      amount,
      paymentMethod,
      status
    });

    await payment.save();
    res.status(201).json(payment);

  } catch (err) {
    res.status(500).json({
      error: "Failed to create payment",
      details: err.message
    });
  }
};