const Showtime = require('../models/showtimeModel');

// 1. Get showtimes with seat statuses (Available, Locked, Booked)
exports.getShowtimes = async (req, res) => {
  try {
    const { movieTitle, location, date } = req.query;
    let query = {};
    if (movieTitle) query.movieTitle = new RegExp(movieTitle, 'i');
    if (location) query.location = location.toLowerCase();
    if (date) query.date = date;

    let showtimes = await Showtime.find(query);

    // If no showtimes exist yet, seed sample showtimes automatically
    if (showtimes.length === 0) {
      const sample = [
        {
          movieTitle: movieTitle || "Namit Malhotra's Ramayana",
          cinemaName: 'PVR: Forum Mall, Koramangala',
          location: location || 'bangalore',
          date: date || '2026-10-30',
          time: '10:15 AM',
          format: '4K Dolby Atmos',
          language: 'Hindi',
          price: 220,
          totalSeats: 40,
          bookedSeats: ['A1', 'A2', 'B4']
        },
        {
          movieTitle: movieTitle || "Namit Malhotra's Ramayana",
          cinemaName: 'INOX: Nexus Mall, Whitefield',
          location: location || 'bangalore',
          date: date || '2026-10-30',
          time: '01:45 PM',
          format: 'IMAX 3D',
          language: 'Hindi',
          price: 480,
          totalSeats: 40,
          bookedSeats: ['C1', 'C2', 'C3', 'D4']
        }
      ];
      showtimes = await Showtime.insertMany(sample);
    }

    res.status(200).json({ success: true, count: showtimes.length, data: showtimes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Seat Management Service: Lock Seats (10 minutes duration)
exports.lockSeats = async (req, res) => {
  try {
    const { showtimeId, seats, userId } = req.body;
    const showtime = await Showtime.findById(showtimeId);
    if (!showtime) return res.status(404).json({ success: false, message: 'Showtime not found' });

    // Clean up expired locked seats first
    const now = new Date();
    showtime.lockedSeats = showtime.lockedSeats.filter(s => new Date(s.expiresAt) > now);

    // Check if any requested seat is already booked or currently locked
    const lockedNumbers = showtime.lockedSeats.map(s => s.seatNumber);
    for (const seat of seats) {
      if (showtime.bookedSeats.includes(seat)) {
        return res.status(400).json({ success: false, message: `Seat ${seat} is already booked!` });
      }
      if (lockedNumbers.includes(seat)) {
        return res.status(400).json({ success: false, message: `Seat ${seat} is currently locked by another customer!` });
      }
    }

    // Lock seats for 10 minutes (600,000 ms)
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
    seats.forEach(seat => {
      showtime.lockedSeats.push({ seatNumber: seat, lockedBy: userId || 'guest', expiresAt });
    });

    await showtime.save();
    res.status(200).json({ 
      success: true, 
      message: `Seats [${seats.join(', ')}] locked for 10 minutes`,
      expiresAt 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. Release locked seats (if user cancels or goes back)
exports.releaseSeats = async (req, res) => {
  try {
    const { showtimeId, seats } = req.body;
    const showtime = await Showtime.findById(showtimeId);
    if (!showtime) return res.status(404).json({ success: false, message: 'Showtime not found' });

    showtime.lockedSeats = showtime.lockedSeats.filter(s => !seats.includes(s.seatNumber));
    await showtime.save();

    res.status(200).json({ success: true, message: 'Seats released successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
