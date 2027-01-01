const crypto = require('crypto');

// 1. Create Payment Order (simulates Razorpay / Stripe Order)
exports.createPaymentOrder = async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt = `rcpt_${Date.now()}` } = req.body;

    // Simulate order ID creation
    const orderId = 'order_' + crypto.randomBytes(8).toString('hex');

    res.status(200).json({
      success: true,
      orderId,
      amount,
      currency,
      receipt,
      key: 'rzp_test_seatsnap_demo'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Verify Payment Signature
exports.verifyPayment = async (req, res) => {
  try {
    const { orderId, paymentId } = req.body;

    // Simulate successful signature verification
    const transactionId = paymentId || ('pay_' + crypto.randomBytes(8).toString('hex'));

    res.status(200).json({
      success: true,
      verified: true,
      transactionId,
      message: 'Payment verified successfully!'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
