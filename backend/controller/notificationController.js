// Notification Service: Handles Email & SMS Reminders and Confirmations

exports.sendEmailNotification = async (req, res) => {
  try {
    const { toEmail, subject, content } = req.body;
    console.log(`[Notification Service] 📨 Sending Email to: ${toEmail}`);
    console.log(`Subject: ${subject}`);
    console.log(`Body: ${content}`);

    res.status(200).json({
      success: true,
      message: `Email successfully sent to ${toEmail}`
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.sendSMSNotification = async (req, res) => {
  try {
    const { phoneNumber, message } = req.body;
    console.log(`[Notification Service] 📱 Sending SMS to: ${phoneNumber}`);
    console.log(`Message: ${message}`);

    res.status(200).json({
      success: true,
      message: `SMS reminder dispatched to ${phoneNumber}`
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
