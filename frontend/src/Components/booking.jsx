import React, { useState } from 'react';
import './bookingpage.css';

const BookingPage = ({ onBack, selectedMovie }) => {
  const [selectedDate, setSelectedDate] = useState('Tomorrow, 29 Oct');
  const [selectedFormat, setSelectedFormat] = useState('2D');
  const [selectedLanguage, setSelectedLanguage] = useState('Hindi');
  const [selectedPriceFilter, setSelectedPriceFilter] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('bengaluru');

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

  const castList = [
    { name: 'Ranbir Kapoor', role: 'Actor (as Rama)', img: 'https://in.bmscdn.com/iedb/artist/images/website/portrait/large/ranbir-kapoor-2813-1683700062.jpg' },
    { name: 'Sai Pallavi', role: 'Actor (as Sita)', img: 'https://in.bmscdn.com/iedb/artist/images/website/portrait/large/sai-pallavi-1050854-1689679237.jpg' },
    { name: 'Yash', role: 'Actor (as Ravana)', img: 'https://in.bmscdn.com/iedb/artist/images/website/portrait/large/yash-11936-24-03-2017-17-38-04.jpg' },
    { name: 'Sunny Deol', role: 'Actor (as Hanuman)', img: 'https://in.bmscdn.com/iedb/artist/images/website/portrait/large/sunny-deol-2285-1683700146.jpg' },
    { name: 'Ravie Dubey', role: 'Actor (as Lakshman)', img: 'https://in.bmscdn.com/iedb/artist/images/website/portrait/large/ravi-dubey-1051566-24-03-2017-14-38-02.jpg' },
    { name: 'Lara Dutta', role: 'Actor (as Kaikeyi)', img: 'https://in.bmscdn.com/iedb/artist/images/website/portrait/large/lara-dutta-1533-24-03-2017-12-32-13.jpg' }
  ];

  const crewList = [
    { name: 'Nitesh Tiwari', role: 'Director', img: 'https://in.bmscdn.com/iedb/artist/images/website/portrait/large/nitesh-tiwari-1043962-24-03-2017-12-58-29.jpg' },
    { name: 'Namit Malhotra', role: 'Producer', img: 'https://in.bmscdn.com/iedb/artist/images/website/portrait/large/namit-malhotra-1077676-17-04-2017-14-10-53.jpg' },
    { name: 'A.R. Rahman', role: 'Musician', img: 'https://in.bmscdn.com/iedb/artist/images/website/portrait/large/a-r-rahman-452-24-03-2017-17-30-36.jpg' },
    { name: 'Hans Zimmer', role: 'Musician', img: 'https://in.bmscdn.com/iedb/artist/images/website/portrait/large/hans-zimmer-1025-24-03-2017-17-48-26.jpg' }
  ];

  const cinemas = [
    {
      id: 1,
      name: 'PVR: Forum Mall, Koramangala',
      info: 'M-Ticket • Food & Beverage • Recliner Available',
      shows: [
        { time: '10:15 AM', type: '4K Dolby Atmos', price: '₹220', status: 'available' },
        { time: '01:45 PM', type: 'IMAX 3D', price: '₹480', status: 'fast-filling' },
        { time: '05:30 PM', type: '4K Dolby 7.1', price: '₹350', status: 'almost-full' },
        { time: '09:15 PM', type: 'IMAX 3D Recliner', price: '₹750', status: 'available' }
      ]
    },
    {
      id: 2,
      name: 'INOX: Nexus Mall, Whitefield',
      info: 'M-Ticket • Food & Beverage • Laser Projection',
      shows: [
        { time: '11:00 AM', type: 'Dolby Atmos 3D', price: '₹280', status: 'available' },
        { time: '02:30 PM', type: 'MX4D 3D', price: '₹550', status: 'fast-filling' },
        { time: '06:45 PM', type: 'Dolby Atmos', price: '₹320', status: 'available' },
        { time: '10:30 PM', type: 'Late Night Special', price: '₹260', status: 'available' }
      ]
    },
    {
      id: 3,
      name: 'Cinepolis: Royal Meenakshi Mall, Bannerghatta',
      info: 'M-Ticket • VIP Lounge • Wheelchair Friendly',
      shows: [
        { time: '10:00 AM', type: '2D Atmos', price: '₹190', status: 'available' },
        { time: '01:15 PM', type: '3D RealD', price: '₹310', status: 'available' },
        { time: '04:45 PM', type: 'VIP Recliner', price: '₹650', status: 'almost-full' },
        { time: '08:00 PM', type: 'VIP Recliner', price: '₹700', status: 'fast-filling' }
      ]
    }
  ];

  const posterImage =
    selectedMovie?.imageUrl ||
    'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-NDUwSysgTGlrZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00451914-znvcyrkyzf-portrait.jpg';

  const movieTitle = selectedMovie?.title || "Namit Malhotra's Ramayana";

  const handleBookTicket = (cinemaName, show) => {
    alert(`🎉 Booking confirmed!\n\nMovie: ${movieTitle}\nCinema: ${cinemaName}\nShowtime: ${show.time} (${show.type})\nPrice: ${show.price}\nDate: ${selectedDate}\nLanguage: ${selectedLanguage} (${selectedFormat})`);
  };

  return (
    <div className="bms-booking-root">
      {/* 1. TOP NAVIGATION BAR WITH SEATSNAP LOGO */}
      <header className="bms-top-nav">
        <div className="bms-nav-left">
          {/* SeatSnap Logo replacing BookMyShow */}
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
              placeholder="Search for Movies, Events, Plays, Sports and Activities"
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
            ← Back to NextPage
          </button>
        </div>
      </header>

      {/* SUB-HEADER CATEGORY BAR */}
      <nav className="bms-sub-nav">
        <div className="bms-sub-nav-left">
          <span className="nav-link active">Movies</span>
          <span className="nav-link">Stream</span>
          <span className="nav-link">Events</span>
          <span className="nav-link">Plays</span>
          <span className="nav-link">Sports</span>
          <span className="nav-link">Activities</span>
        </div>
        <div className="bms-sub-nav-right">
          <span className="nav-link-secondary">ListYourShow</span>
          <span className="nav-link-secondary">Corporates</span>
          <span className="nav-link-secondary">Offers</span>
          <span className="nav-link-secondary">Gift Cards</span>
        </div>
      </nav>

      {/* 2. MOVIE HERO BANNER */}
      <section className="bms-hero-banner">
        <div className="bms-hero-overlay"></div>
        <div className="bms-hero-content">
          <div className="bms-poster-wrapper">
            <img src={posterImage} alt={movieTitle} className="bms-main-poster" />
            <div className="bms-in-cinemas-tag">In Cinemas 5 Nov 2026</div>
          </div>

          <div className="bms-movie-meta">
            <h1 className="bms-movie-heading">{movieTitle}</h1>
            
            <div className="bms-interest-card">
              <div className="interest-left">
                <span className="star-symbol">⭐</span>
                <span className="interest-count">450K+</span>
                <span className="interest-text">are interested & waiting for release</span>
              </div>
              <button className="btn-bms-interested">I'm interested</button>
            </div>

            <div className="bms-chips-row">
              <span className="bms-chip">2D</span>
              <span className="bms-chip">3D</span>
              <span className="bms-chip">IMAX 3D</span>
              <span className="bms-chip">MX4D 3D</span>
              <span className="bms-chip">Dolby Cinema</span>
            </div>

            <div className="bms-chips-row lang-row">
              <span className="bms-lang-badge">Hindi</span>
              <span className="bms-lang-badge">Telugu</span>
              <span className="bms-lang-badge">Kannada</span>
              <span className="bms-lang-badge">Tamil</span>
              <span className="bms-lang-badge">Malayalam</span>
            </div>

            <div className="bms-quick-info">
              <span>3h 15m</span>
              <span>•</span>
              <span>Action, Adventure, Drama, Mythological</span>
              <span>•</span>
              <span>UA</span>
              <span>•</span>
              <span>5 Nov, 2026</span>
            </div>

            <div className="bms-hero-action">
              <a href="#showtimesSection" className="btn-book-tickets-hero">
                Book tickets
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DATE SELECTOR & SHOWTIME FILTERS */}
      <section id="showtimesSection" className="bms-date-bar-section">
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

        <div className="bms-filter-strip">
          <div className="filter-group">
            <span className="filter-title">Language:</span>
            {['Hindi', 'Telugu', 'Kannada', 'Tamil', 'Malayalam'].map((lang) => (
              <button
                key={lang}
                className={`filter-btn ${selectedLanguage === lang ? 'active' : ''}`}
                onClick={() => setSelectedLanguage(lang)}
              >
                {lang}
              </button>
            ))}
          </div>

          <div className="filter-group">
            <span className="filter-title">Format:</span>
            {['2D', '3D', 'IMAX 3D'].map((fmt) => (
              <button
                key={fmt}
                className={`filter-btn ${selectedFormat === fmt ? 'active' : ''}`}
                onClick={() => setSelectedFormat(fmt)}
              >
                {fmt}
              </button>
            ))}
          </div>

          <div className="filter-group">
            <span className="filter-title">Price:</span>
            {['All', '₹0-₹300', '₹301-₹500', '₹500+'].map((pr) => (
              <button
                key={pr}
                className={`filter-btn ${selectedPriceFilter === pr ? 'active' : ''}`}
                onClick={() => setSelectedPriceFilter(pr)}
              >
                {pr}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CINEMA HALLS & SHOWTIMES */}
      <main className="bms-cinemas-container">
        <div className="bms-legend-row">
          <span className="legend-item"><span className="legend-dot available"></span> Available</span>
          <span className="legend-item"><span className="legend-dot fast-filling"></span> Fast Filling</span>
          <span className="legend-item"><span className="legend-dot almost-full"></span> Almost Full</span>
          <span className="legend-item">🟢 LAN / Food Available</span>
        </div>

        {cinemas.map((cinema) => (
          <div key={cinema.id} className="bms-cinema-card">
            <div className="cinema-header">
              <div className="cinema-name-box">
                <span className="heart-icon">🤍</span>
                <h3 className="cinema-name">{cinema.name}</h3>
              </div>
              <div className="cinema-facilities">{cinema.info}</div>
            </div>

            <div className="cinema-showtimes-grid">
              {cinema.shows.map((show, idx) => (
                <div
                  key={idx}
                  className={`showtime-pill ${show.status}`}
                  onClick={() => handleBookTicket(cinema.name, show)}
                >
                  <span className="show-time">{show.time}</span>
                  <span className="show-type">{show.type}</span>
                  <span className="show-price">{show.price}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>

      {/* 5. ABOUT THE MOVIE, CAST & CREW */}
      <section className="bms-about-section">
        <h2 className="bms-section-title">About the Movie</h2>
        <p className="bms-synopsis">
          Namit Malhotra’s Ramayana is an upcoming cinematic magnum opus directed by Nitesh Tiwari. 
          The film brings the timeless epic alive on unprecedented visual scale with state-of-the-art VFX, 
          featuring Ranbir Kapoor as Lord Rama, Sai Pallavi as Mata Sita, Yash as Ravana, and Sunny Deol 
          as Lord Hanuman, with music scored by Academy Award winners A.R. Rahman and Hans Zimmer.
        </p>

        <h2 className="bms-section-title" style={{ marginTop: '36px' }}>Cast</h2>
        <div className="bms-people-carousel">
          {castList.map((actor, idx) => (
            <div key={idx} className="person-card">
              <img src={actor.img} alt={actor.name} className="person-avatar" />
              <div className="person-name">{actor.name}</div>
              <div className="person-role">{actor.role}</div>
            </div>
          ))}
        </div>

        <h2 className="bms-section-title" style={{ marginTop: '36px' }}>Crew</h2>
        <div className="bms-people-carousel">
          {crewList.map((crew, idx) => (
            <div key={idx} className="person-card">
              <img src={crew.img} alt={crew.name} className="person-avatar" />
              <div className="person-name">{crew.name}</div>
              <div className="person-role">{crew.role}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bms-footer">
        <div className="footer-seatsnap-brand">
          <div className="logo-icon-box">SS</div>
          <span>seat<span>snap</span></span>
        </div>
        <p>© 2026 SeatSnap Entertainment Pvt. Ltd. All Rights Reserved.</p>
        <p className="footer-disclaimer">
          The content and images are used for movie preview & ticket booking interface.
        </p>
      </footer>
    </div>
  );
};

export default BookingPage;