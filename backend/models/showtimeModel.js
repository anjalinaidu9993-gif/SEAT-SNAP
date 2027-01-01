const mongoose = require('mongoose');

const showtimeSchema = new mongoose.Schema({
  movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
  movieTitle: { type: String, required: true },
  cinemaName: { type: String, required: true }, // e.g. 'PVR: Forum Mall, Koramangala'
  location: { type: String, required: true }, // e.g. 'bangalore', 'hyderbad'
  date: { type: String, required: true }, // e.g. '2026-10-30'
  time: { type: String, required: true }, // e.g. '10:15 AM'
  format: { type: String, default: '2D' }, // '2D', '3D', 'IMAX 3D'
  language: { type: String, default: 'Hindi' },
  price: { type: Number, required: true }, // e.g. 250
  totalSeats: { type: Number, default: 60 },
  bookedSeats: [{ type: String }], // Array of seat numbers e.g. ['A1', 'A2', 'C4']
  lockedSeats: [{
    seatNumber: String,
    lockedBy: String, // userId or guestId
    expiresAt: Date
  }]
}, { timestamps: true });

module.exports = mongoose.model('Showtime', showtimeSchema);
