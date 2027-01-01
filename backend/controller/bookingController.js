const Booking = require('../models/bookingModel');
const Showtime = require('../models/showtimeModel');

// 1. Confirm Booking & Mark Seats as Booked
exports.createBooking = async (req, res) => {
  try {
    const {
      userId,
      userEmail,
      userPhone,
      movieTitle,
      cinemaName,
      location,
      showDate,
      showTime,
      format,
      language,
      seats,
      totalAmount,
      showtimeId,
      paymentTransactionId
    } = req.body;

    // Generate unique booking code
    const bookingId = 'SNAP-' + Math.random().toString(36).substring(2, 8).toUpperCase();

    // Create Booking record
    const booking = await Booking.create({
      bookingId,
      userId: userId || 'guest_user',
      userEmail: userEmail || 'customer@seatsnap.com',
      userPhone: userPhone || '',
      movieTitle,
      cinemaName,
      location,
      showDate,
      showTime,
      format: format || '2D',
      language: language || 'Hindi',
      seats,
      totalAmount,
      paymentStatus: 'paid',
      paymentTransactionId: paymentTransactionId || ('TXN_' + Date.now()),
      bookingStatus: 'confirmed'
    });

    // Update Showtime: Add to bookedSeats and remove from lockedSeats
    if (showtimeId) {
      const showtime = await Showtime.findById(showtimeId);
      if (showtime) {
        showtime.bookedSeats.push(...seats);
        showtime.lockedSeats = showtime.lockedSeats.filter(s => !seats.includes(s.seatNumber));
        await showtime.save();
      }
    }

    // Call simulated Notification Service (Email & SMS)
    console.log(`[Notification Service] 📧 Booking email confirmation sent to ${userEmail} for Booking ID: ${bookingId}`);
    console.log(`[Notification Service] 📱 SMS reminder sent to ${userPhone || 'user'}: Your SeatSnap ticket for ${movieTitle} is confirmed!`);

    res.status(201).json({
      success: true,
      message: 'Booking confirmed successfully!',
      data: booking
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Get User's Booking History
exports.getUserBookings = async (req, res) => {
  try {
    const { email, userId } = req.query;
    let query = {};
    if (email) query.userEmail = email;
    if (userId) query.userId = userId;

    const bookings = await Booking.find(query).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. Cancel Booking & Issue Refund
exports.cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const booking = await Booking.findOne({ bookingId });
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    booking.bookingStatus = 'cancelled';
    booking.paymentStatus = 'refunded';
    await booking.save();

    // Release seats in Showtime
    await Showtime.updateOne(
      { cinemaName: booking.cinemaName, time: booking.showTime },
      { $pull: { bookedSeats: { $in: booking.seats } } }
    );

    console.log(`[Payment Service] 💳 Refund initiated for Booking ID: ${bookingId}, Amount: ₹${booking.totalAmount}`);
    console.log(`[Notification Service] 📧 Cancellation confirmation sent to ${booking.userEmail}`);

    res.status(200).json({
      success: true,
      message: `Booking ${bookingId} cancelled successfully. Refund of ₹${booking.totalAmount} will reflect in 3-5 business days.`
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
