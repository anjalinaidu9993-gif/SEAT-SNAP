const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  phoneNumber: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Password is required']
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },

  // 1. User Liked Movies
  likes: [{
    movieId: { type: String },
    title: { type: String },
    imageUrl: { type: String },
    likedAt: { type: Date, default: Date.now }
  }],

  // 2. User Watch & Browsing History
  history: [{
    movieId: { type: String },
    title: { type: String },
    imageUrl: { type: String },
    action: { type: String, default: 'viewed' },
    viewedAt: { type: Date, default: Date.now }
  }],

  // 3. User Booking & Payment Transactions
  transactions: [{
    transactionId: { type: String, required: true },
    bookingId: { type: String, required: true },
    movieTitle: { type: String, required: true },
    cinemaName: { type: String },
    seats: [String],
    amount: { type: Number, required: true },
    paymentStatus: { type: String, default: 'successful' },
    paymentMethod: { type: String, default: 'Razorpay / Card' },
    createdAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
