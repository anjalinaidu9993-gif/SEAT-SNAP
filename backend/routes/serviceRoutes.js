const express = require('express');
const router = express.Router();

const { getAllMovies, createMovie, seedMovies } = require('../controller/movieController');
const { getShowtimes, lockSeats, releaseSeats } = require('../controller/seatController');
const { createBooking, getUserBookings, cancelBooking } = require('../controller/bookingController');
const { createPaymentOrder, verifyPayment } = require('../controller/paymentController');
const { sendEmailNotification, sendSMSNotification } = require('../controller/notificationController');

// 1. Movie & Show Service Routes
router.get('/movies', getAllMovies);
router.post('/movies', createMovie);
router.post('/movies/seed', seedMovies);

// 2. Showtime & Seat Management Service Routes
router.get('/showtimes', getShowtimes);
router.post('/seats/lock', lockSeats);
router.post('/seats/release', releaseSeats);

// 3. Booking Service Routes
router.post('/bookings', createBooking);
router.get('/bookings', getUserBookings);
router.post('/bookings/cancel/:bookingId', cancelBooking);

// 4. Payment Service Routes
router.post('/payments/order', createPaymentOrder);
router.post('/payments/verify', verifyPayment);

// 5. Notification Service Routes
router.post('/notify/email', sendEmailNotification);
router.post('/notify/sms', sendSMSNotification);

module.exports = router;
