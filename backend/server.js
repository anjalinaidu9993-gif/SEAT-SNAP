const express = require('express');
const cors = require('cors');
const connectDB = require('./config/dbconnection');
const userRoutes = require('./routes/userRoutes');
const serviceRoutes = require('./routes/serviceRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// 1. Auth & User Service API
app.use('/api/user/', userRoutes);

// 2. Movie, Seat Management, Booking, Payment & Notification Services API
app.use('/api', serviceRoutes);

const PORT = 5500;
app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`🚀 SeatSnap Backend Services running on PORT ${PORT}`);
  console.log(`👉 Auth & User API:     http://localhost:${PORT}/api/user`);
  console.log(`👉 Movies API:          http://localhost:${PORT}/api/movies`);
  console.log(`👉 Showtimes & Seats:   http://localhost:${PORT}/api/showtimes`);
  console.log(`👉 Booking API:         http://localhost:${PORT}/api/bookings`);
  console.log(`👉 Payment API:         http://localhost:${PORT}/api/payments`);
  console.log(`👉 Notification API:    http://localhost:${PORT}/api/notify`);
  console.log(`===============================================`);
});
