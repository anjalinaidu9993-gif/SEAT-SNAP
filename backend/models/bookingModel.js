const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  bookingId: { type: String, unique: true, required: true },
  userId: { type: String, required: true },
  userEmail: { type: String, required: true },
  userPhone: { type: String },
  movieTitle: { type: String, required: true },
  cinemaName: { type: String, required: true },
  location: { type: String, required: true },
  showDate: { type: String, required: true },
  showTime: { type: String, required: true },
  format: { type: String, default: '2D' },
  language: { type: String, default: 'Hindi' },
  seats: [{ type: String, required: true }], // ['A1', 'A2']
  totalAmount: { type: Number, required: true },
  paymentStatus: { 
    type: String, 
    enum: ['pending', 'paid', 'failed', 'refunded'], 
    default: 'paid' 
  },
  paymentMethod: { type: String, default: 'Online / Razorpay' },
  paymentTransactionId: { type: String },
  bookingStatus: { 
    type: String, 
    enum: ['confirmed', 'cancelled'], 
    default: 'confirmed' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
