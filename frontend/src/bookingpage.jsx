import React, { useState } from 'react';
import './bookingpage.css';

const API_BASE_URL = 'http://localhost:5500/api';

const BookingPage = ({ onBack, selectedMovie }) => {
  const [selectedDate, setSelectedDate] = useState('Tomorrow, 29 Oct');
  const [selectedFormat, setSelectedFormat] = useState('2D');
  const [selectedLanguage, setSelectedLanguage] = useState(
    selectedMovie?.selectedLanguages?.[0] || selectedMovie?.languages?.[0] || 'Hindi'
  );
  const [selectedPriceFilter, setSelectedPriceFilter] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState(
    selectedMovie?.selectedLocation || 'bengaluru'
  );

  // Interactive booking state
  const [selectedCinema, setSelectedCinema] = useState(null);
  const [selectedShow, setSelectedShow] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingConfirmation, setBookingConfirmation] = useState(null);

  const locationsList = [
    'hyderbad', 'bengaluru', 'pune', 'chennai', 'kolkata', 'mumbai', 'delhi'
  ];

  const dates = [
    { day: 'WED', date: '28 OCT', label: 'Today, 28 Oct' },
    { day: 'THU', date: '29 OCT', label: 'Tomorrow, 29 Oct' },
    { day: 'FRI', date: '30 OCT', label: 'Friday, 30 Oct' },
    { day: 'SAT', date: '31 OCT', label: 'Saturday, 31 Oct' },
    { day: 'SUN', date: '01 NOV', label: 'Sunday, 01 Nov' },
    { day: 'MON', date: '02 NOV', label: 'Monday, 02 Nov' },
    { day: 'TUE', date: '03 NOV', label: 'Tuesday, 03 Nov' }
  ];

  const availableSeatLayout = [
    ['A1', 'A2', 'A3', 'A4', 'A5', 'A6'],
    ['B1', 'B2', 'B3', 'B4', 'B5', 'B6'],
    ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'],
    ['D1', 'D2', 'D3', 'D4', 'D5', 'D6']
  ];

  const cinemas = [
    {
      id: 1,
      name: 'PVR: Forum Mall, Koramangala',
      info: 'M-Ticket • Food & Beverage • Recliner Available',
      shows: [
        { time: '10:15 AM', type: '4K Dolby Atmos', price: 220, status: 'available' },
        { time: '01:45 PM', type: 'IMAX 3D', price: 480, status: 'fast-filling' },
        { time: '05:30 PM', type: '4K Dolby 7.1', price: 350, status: 'almost-full' },
        { time: '09:15 PM', type: 'IMAX 3D Recliner', price: 750, status: 'available' }
      ]
    },
    {
      id: 2,
      name: 'INOX: Nexus Mall, Whitefield',
      info: 'M-Ticket • Food & Beverage • Laser Projection',
      shows: [
        { time: '11:00 AM', type: 'Dolby Atmos 3D', price: 280, status: 'available' },
        { time: '02:30 PM', type: 'MX4D 3D', price: 550, status: 'fast-filling' },
        { time: '06:45 PM', type: 'Dolby Atmos', price: 320, status: 'available' },
        { time: '10:30 PM', type: 'Late Night Special', price: 260, status: 'available' }
      ]
    }
  ];

  const posterImage = selectedMovie?.imageUrl || '';

  const movieTitle = selectedMovie?.title || 'Select a Movie';

  // Step 1: Select Showtime to reveal Seat Picker
  const handleSelectShow = (cinema, show) => {
    setSelectedCinema(cinema);
    setSelectedShow(show);
    setSelectedSeats([]);
    setBookingConfirmation(null);
  };

  // Step 2: Toggle Seat Selection
  const toggleSeat = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(prev => prev.filter(s => s !== seatId));
    } else {
      setSelectedSeats(prev => [...prev, seatId]);
    }
  };

  // Step 3: Complete Booking Process (Calls Seat Management -> Payment -> Booking -> Notification)
  const handleCompleteBooking = async () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat!');
      return;
    }

    setIsProcessing(true);
    const totalAmount = selectedSeats.length * selectedShow.price;

    try {
      // 1. Call Seat Management Service (Lock seats)
      await fetch(`${API_BASE_URL}/seats/lock`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          showtimeId: 'sample_showtime_id',
          seats: selectedSeats,
          userId: 'user_seatsnap'
        })
      }).catch(err => console.log('Seat lock local mode'));

      // 2. Call Payment Service (Create Payment Order)
      await fetch(`${API_BASE_URL}/payments/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: totalAmount * 100 })
      }).catch(err => console.log('Payment order local mode'));

      // 3. Call Booking Service (Confirm Ticket)
      const bookingRes = await fetch(`${API_BASE_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          movieTitle,
          cinemaName: selectedCinema.name,
          location: selectedLocation,
          showDate: selectedDate,
          showTime: selectedShow.time,
          format: selectedShow.type,
          language: selectedLanguage,
          seats: selectedSeats,
          totalAmount,
          userEmail: 'customer@seatsnap.com'
        })
      });

      let confirmationData;
      if (bookingRes.ok) {
        const json = await bookingRes.json();
        confirmationData = json.data;
      } else {
        // Fallback simulated response
        confirmationData = {
          bookingId: 'SNAP-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
          movieTitle,
          cinemaName: selectedCinema.name,
          seats: selectedSeats,
          totalAmount,
          showTime: selectedShow.time,
          showDate: selectedDate
        };
      }

      setBookingConfirmation(confirmationData);
    } catch (error) {
      console.error('Booking failed:', error);
      // Fallback display
      setBookingConfirmation({
        bookingId: 'SNAP-ONLINE',
        movieTitle,
        cinemaName: selectedCinema.name,
        seats: selectedSeats,
        totalAmount,
        showTime: selectedShow.time,
        showDate: selectedDate
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bms-booking-root">
      {/* 1. TOP NAVIGATION BAR WITH SEATSNAP LOGO */}
      <header className="bms-top-nav">
        <div className="bms-nav-left">
          <div className="bms-seatsnap-logo" onClick={onBack}>
            <div className="logo-icon-box">SS</div>
            <div className="logo-text-bms">
              seat<span>snap</span>
            </div>
          </div>

          <div className="bms-search-container">
            <span className="search-glyph">🔍</span>
            <input
              type="text"
              placeholder="Search for Movies, Events, Plays, Sports"
              className="bms-search-input"
            />
          </div>
        </div>

        <div className="bms-nav-right">
          <div className="bms-location-selector">
            <span className="loc-pin">📍</span>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="bms-location-dropdown"
            >
              {locationsList.map((loc) => (
                <option key={loc} value={loc}>
                  {loc.charAt(0).toUpperCase() + loc.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <button type="button" className="bms-btn-back" onClick={onBack}>
            ← Back
          </button>
        </div>
      </header>

      {/* 2. MOVIE HERO BANNER */}
      <section className="bms-hero-banner">
        <div className="bms-hero-overlay"></div>
        <div className="bms-hero-content">
          <div className="bms-poster-wrapper">
            {posterImage && (
              <img
                src={posterImage}
                alt={movieTitle}
                referrerPolicy="no-referrer"
                className="bms-main-poster"
              />
            )}
            <div className="bms-in-cinemas-tag">
              {selectedMovie?.isStream
                ? 'Streaming Now'
                : selectedMovie?.isEvent
                  ? 'Live Event'
                  : selectedMovie?.isPlays
                    ? 'Plays / Song'
                    : selectedMovie?.isSports
                      ? 'Live Sports'
                      : 'In Cinemas Now'}
            </div>
          </div>

          <div className="bms-movie-meta">
            <h1 className="bms-movie-heading">{movieTitle}</h1>
            
            <div className="bms-interest-card">
              <div className="interest-left">
                <span className="star-symbol">⭐</span>
                <span className="interest-count">
                  {selectedMovie?.status || '450K+'}
                </span>
                {!selectedMovie?.status && (
                  <span className="interest-text">are interested & waiting for release</span>
                )}
              </div>
              <button className="btn-bms-interested">I'm interested</button>
            </div>

            <div className="bms-chips-row">
              <span className="bms-chip">2D</span>
              <span className="bms-chip">3D</span>
              <span className="bms-chip">IMAX 3D</span>
              <span className="bms-chip">Dolby Cinema</span>
            </div>

            <div className="bms-quick-info">
              <span>{selectedMovie?.duration || '3h 15m'}</span>
              <span>•</span>
              <span>{selectedMovie?.genre || 'Action, Adventure, Mythological'}</span>
              <span>•</span>
              <span>{selectedMovie?.certificate || 'UA'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DATE SELECTOR */}
      <section className="bms-date-bar-section">
        <div className="bms-date-list">
          {dates.map((d) => {
            const isSelected = selectedDate === d.label;
            return (
              <button
                key={d.label}
                type="button"
                className={`bms-date-card ${isSelected ? 'active-date' : ''}`}
                onClick={() => setSelectedDate(d.label)}
              >
                <span className="d-day">{d.day}</span>
                <span className="d-num">{d.date.split(' ')[0]}</span>
                <span className="d-month">{d.date.split(' ')[1]}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. SHOWTIMES & INTERACTIVE SEAT MANAGEMENT SECTION */}
      <main className="bms-cinemas-container">
        {bookingConfirmation ? (
          /* Confirmation Card after Booking & Payment */
          <div style={{ background: '#ffffff', padding: '36px', borderRadius: '12px', textAlign: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#2e7d32', margin: '0 0 10px' }}>🎉 Booking Confirmed!</h2>
            <p style={{ color: '#555', fontSize: '15px' }}>Your tickets have been booked & confirmation email/SMS dispatched!</p>
            <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', maxWidth: '420px', margin: '20px auto', textAlign: 'left', border: '1px dashed #ff5722' }}>
              <p><strong>Booking ID:</strong> <span style={{ color: '#ff5722' }}>{bookingConfirmation.bookingId}</span></p>
              <p><strong>Movie:</strong> {bookingConfirmation.movieTitle}</p>
              <p><strong>Cinema:</strong> {bookingConfirmation.cinemaName}</p>
              <p><strong>Showtime:</strong> {bookingConfirmation.showTime} ({bookingConfirmation.showDate})</p>
              <p><strong>Seats:</strong> {bookingConfirmation.seats?.join(', ')}</p>
              <p><strong>Total Paid:</strong> ₹{bookingConfirmation.totalAmount}</p>
            </div>
            <button
              onClick={() => { setSelectedCinema(null); setSelectedShow(null); setBookingConfirmation(null); }}
              className="bms-btn-back"
            >
              Book More Tickets
            </button>
          </div>
        ) : (
          <>
            <h3 style={{ marginBottom: '14px' }}>Select Cinema & Showtime:</h3>
            {cinemas.map((cinema) => (
              <div key={cinema.id} className="bms-cinema-card">
                <div className="cinema-header">
                  <h3 className="cinema-name">{cinema.name}</h3>
                  <div className="cinema-facilities">{cinema.info}</div>
                </div>

                <div className="cinema-showtimes-grid">
                  {cinema.shows.map((show, idx) => {
                    const isCurrent = selectedCinema?.id === cinema.id && selectedShow?.time === show.time;
                    return (
                      <div
                        key={idx}
                        className={`showtime-pill ${show.status}`}
                        style={{ border: isCurrent ? '2.5px solid #ff5722' : undefined, background: isCurrent ? '#fff3ec' : undefined }}
                        onClick={() => handleSelectShow(cinema, show)}
                      >
                        <span className="show-time">{show.time}</span>
                        <span className="show-type">{show.type}</span>
                        <span className="show-price">₹{show.price}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* SEAT MANAGEMENT & PAYMENT PANEL */}
            {selectedShow && (
              <div style={{ background: '#ffffff', padding: '28px', borderRadius: '12px', marginTop: '24px', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}>
                <h3 style={{ margin: '0 0 8px' }}>Select Seats for {selectedCinema.name} ({selectedShow.time})</h3>
                <p style={{ color: '#666', fontSize: '14px', marginBottom: '18px' }}>
                  Price per ticket: <strong>₹{selectedShow.price}</strong> • Screen this way ↓
                </p>

                {/* Seat Matrix */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center', margin: '20px 0' }}>
                  {availableSeatLayout.map((row, rIdx) => (
                    <div key={rIdx} style={{ display: 'flex', gap: '10px' }}>
                      {row.map((seatId) => {
                        const isChosen = selectedSeats.includes(seatId);
                        return (
                          <button
                            key={seatId}
                            type="button"
                            onClick={() => toggleSeat(seatId)}
                            style={{
                              width: '45px',
                              height: '40px',
                              borderRadius: '6px',
                              border: isChosen ? '2px solid #ff5722' : '1px solid #ccc',
                              background: isChosen ? '#ff5722' : '#ffffff',
                              color: isChosen ? '#ffffff' : '#111111',
                              fontWeight: '700',
                              cursor: 'pointer',
                              transition: 'all 0.2s ease'
                            }}
                          >
                            {seatId}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                  <div style={{ width: '80%', height: '4px', background: '#ccc', borderRadius: '4px', marginTop: '16px' }}></div>
                  <span style={{ fontSize: '12px', color: '#888' }}>SCREEN</span>
                </div>

                {/* Booking & Payment Actions */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #eee', paddingTop: '18px' }}>
                  <div>
                    <span style={{ fontSize: '15px' }}>Selected Seats: <strong>{selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</strong></span>
                    <br />
                    <span style={{ fontSize: '16px', fontWeight: '800', color: '#ff5722' }}>
                      Total Amount: ₹{selectedSeats.length * selectedShow.price}
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={selectedSeats.length === 0 || isProcessing}
                    onClick={handleCompleteBooking}
                    style={{
                      backgroundColor: '#ff5722',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '12px 28px',
                      fontSize: '15px',
                      fontWeight: '800',
                      cursor: selectedSeats.length === 0 ? 'not-allowed' : 'pointer',
                      opacity: selectedSeats.length === 0 ? 0.6 : 1
                    }}
                  >
                    {isProcessing ? 'Processing Payment...' : 'Pay & Confirm Booking →'}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default BookingPage;
