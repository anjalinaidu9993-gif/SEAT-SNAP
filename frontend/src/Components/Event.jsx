import React, { useState } from 'react';
import './displayuser.css'; // Reuses the exact same CSS as displayuser

// Clean fallback poster generator (replace imageUrl with your own image link anytime)
const makeEventPoster = (title, tag, accent = '#ff5722') =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#14161f"/>
          <stop offset="100%" stop-color="#0b0c10"/>
        </linearGradient>
      </defs>
      <rect width="400" height="600" fill="url(#bg)"/>
      <rect x="24" y="24" width="130" height="32" rx="6" fill="${accent}"/>
      <text x="89" y="45" fill="#ffffff" font-family="Arial, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">STREAM HD</text>
      <text x="200" y="275" fill="#ffffff" font-family="Arial, sans-serif" font-size="28" font-weight="bold" text-anchor="middle">${title}</text>
      <text x="200" y="320" fill="#b0b4c0" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">${tag}</text>
      <text x="200" y="545" fill="#8796cb" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">Replace imageUrl in Stream.jsx</text>
    </svg>`
  )}`;

const Event = ({ onNavigateToLogin, onNavigateToNextPage, onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Event');
  const [selectedLocation, setSelectedLocation] = useState('hyderbad');

  // ── LOCATIONS (Radio Buttons) ─────────────────────────────────────────────
  const locationsList = [
    'hyderbad', 'bangalore', 'pune',
    'chennai', 'kolkata', 'mumbai', 'delhi'
  ];

  // ── STREAMING MEDIA LIST ──────────────────────────────────────────────────
  // Paste your own image URLs, movie details, specific languages, and watchUrl here.
  // Clicking "Watch" opens NextPage with that exact stream movie's details.
  const EventList = [
    {
     id: 1,
    title: 'Sunburn Festival 2026',
    imageUrl:'https://sunburn.in/wp-content/uploads/2026/11/SBF-Lineup_1920x1080-2.jpg',
    status: '⭐ 9.2/10 • Live Music Festival',
    cast: 'Martin Garrix, DJ Snake, Alan Walker',
    director: 'Sunburn Team',
    duration: '6h 00m',
    genre: 'EDM, Music, Festival',
    certificate: 'All Ages',
    description: 'Experience an unforgettable electronic dance music festival with world-famous DJs and amazing performances.',
    languages: ['English', 'Hindi'],
    watchUrl: 'https://www.bookmyshow.com'
  },
  {
    id: 2,
    title: 'Arijit Singh Live Concert',
    imageUrl: 'https://m.media-amazon.com/images/I/71nIl1Vk3hL.jpg',
    status: '⭐ 9.5/10 • Live Concert',
    cast: 'Arijit Singh',
    director: 'Live Events Team',
    duration: '3h 00m',
    genre: 'Music, Romantic, Live',
    certificate: 'All Ages',
    description: 'Enjoy a magical evening filled with beautiful songs and unforgettable live performances.',
    languages: ['Hindi'],
    watchUrl: 'https://www.bookmyshow.com'
  },
  {
    id: 3,
    title: 'Comedy Night Live',
    imageUrl: 'https://thumbs.dreamstime.com/b/stand-up-comedy-night-live-show-poster-design-template-standup-microphone-fire-blue-background-hot-jokes-roast-concept-165514759.jpg',
    status: '⭐ 8.8/10 • Stand-up Comedy',
    cast: 'Popular Stand-up Comedians',
    director: 'Comedy Events Team',
    duration: '2h 00m',
    genre: 'Comedy, Entertainment',
    certificate: 'UA',
    description: 'Enjoy a fun-filled night with hilarious jokes, comedy performances and entertainment.',
    languages: ['English', 'Hindi', 'Telugu'],
    watchUrl: 'https://www.bookmyshow.com'
  },
  {
    id: 4,
    title: 'IPL Cricket Live',
    imageUrl:'https://thumbs.dreamstime.com/b/stand-up-comedy-night-live-show-poster-design-template-standup-microphone-fire-blue-background-hot-jokes-roast-concept-165514759.jpg',
    status: '⭐ 9.7/10 • Live Sports Event',
    cast: 'International Cricket Players',
    director: 'IPL Organizing Team',
    duration: '4h 00m',
    genre: 'Sports, Cricket',
    certificate: 'All Ages',
    description: 'Experience exciting cricket action, thrilling sixes and unforgettable moments in the stadium.',
    languages: ['English', 'Hindi'],
    watchUrl: 'https://www.bookmyshow.com'
  },
  {
    id: 5,
    title: 'Tech Innovation Expo',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd0oB65rl47vN34X89PT8pR-0oXY6XVqfEHldJ7TfaUg&s=10',
    status: '⭐ 8.9/10 • Technology Exhibition',
    cast: 'Technology Experts, Developers and Innovators',
    director: 'Tech Expo Team',
    duration: '5h 00m',
    genre: 'Technology, Education, Exhibition',
    certificate: 'All Ages',
    description: 'Explore modern technologies, artificial intelligence, robotics and innovative projects.',
    languages: ['English', 'Hindi'],
    watchUrl: 'https://www.bookmyshow.com'
  },
  {
    id: 6,
    title: 'Food Carnival 2026',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB4gGRIEzrlOw8W2muQMJnsM3fzbaR4qRHLg7StP5AyQ&s=10',
    status: '⭐ 9.0/10 • Food Festival',
    cast: 'Popular Chefs and Food Stalls',
    director: 'Food Carnival Team',
    duration: '4h 00m',
    genre: 'Food, Festival, Entertainment',
    certificate: 'All Ages',
    description: 'Discover delicious foods, traditional dishes and international cuisines in one place.',
    languages: ['English', 'Hindi', 'Telugu'],
    watchUrl: 'https://www.bookmyshow.com'
  },
  {
    id: 7,
    title: 'Fashion Show 2026',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHH3gCtZTYvUrdAS5OUiIlirJHeHtbFPvDri8D_hpYPw&s=10',
    status: '⭐ 8.6/10 • Fashion Event',
    cast: 'Models, Designers and Fashion Artists',
    director: 'Fashion Events Team',
    duration: '2h 30m',
    genre: 'Fashion, Lifestyle, Entertainment',
    certificate: 'All Ages',
    description: 'Witness stunning fashion collections, creative designs and spectacular runway performances.',
    languages: ['English', 'Hindi'],
    watchUrl: 'https://www.bookmyshow.com'
  },
  {
    id: 8,
    title: 'Dance Championship',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaoXCuG238rjaIPddKGB7HMJlOE5DZcWPlbqT5UnZfcA&s',
    status: '⭐ 9.3/10 • Dance Competition',
    cast: 'Professional Dancers and Dance Teams',
    director: 'Dance Events Team',
    duration: '3h 00m',
    genre: 'Dance, Competition, Entertainment',
    certificate: 'All Ages',
    description: 'Watch talented dancers compete with amazing performances and energetic dance styles.',
    languages: ['English', 'Hindi', 'Telugu'],
    watchUrl: 'https://www.bookmyshow.com'
    }
    // ⬇️ Paste more stream links, images, and movie details here as needed!
  ];

  // ── Filter by search ──────────────────────────────────────────────────────
  const filteredEvent = EventList.filter((m) =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (m.genre && m.genre.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (m.cast && m.cast.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleWatchClick = (EventItem) => {
    if (onNavigateToNextPage) {
      onNavigateToNextPage({
        ...EventItem,
        isEvent: true,
        selectedLocation,
      });
    }
  };

  const handleCategoryClick = (item) => {
    setActiveCategory(item);
    if (item === 'Movies' && onBack) {
      onBack(); // Navigate back to Movies / displayuser
    }
  };

  return (
    <div className="display-container">
      {/* 1. TOP NAVBAR */}
      <header className="top-navbar">
        {/* Logo */}
        <div className="logo-container" onClick={onBack} style={{ cursor: 'pointer' }}>
          <div className="logo-icon">SS</div>
          <span className="logo-text">
            seat<span>snap</span>
          </span>
        </div>

        {/* Search Bar */}
        <div className="search-wrapper">
          <span className="search-icon-svg">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search for Events"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Locations — Radio Buttons */}
        <div className="locations-container">
          <span className="locations-label">Locations:</span>
          <div className="checkbox-list">
            {locationsList.map((loc) => (
              <label key={loc} className="location-item">
                <input
                  type="radio"
                  name="Event-location"
                  className="location-radio"
                  value={loc}
                  checked={selectedLocation === loc}
                  onChange={() => setSelectedLocation(loc)}
                />
                <span>{loc.charAt(0).toUpperCase() + loc.slice(1)}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Sign In Button */}
        <button type="button" className="btn-signin" onClick={onNavigateToLogin}>
          Sign In
        </button>
      </header>

      {/* 2. SUB-NAVBAR */}
      <nav className="sub-navbar">
        {['Movies', 'Stream', 'Event', 'Plays', 'Sports'].map((item) => (
          <button
            key={item}
            type="button"
            className={`sub-nav-btn ${activeCategory === item ? 'active' : ''}`}
            onClick={() => handleCategoryClick(item)}
          >
            {item}
          </button>
        ))}
      </nav>

      {/* 3. STREAM MEDIA GRID (Reuses exact displayuser layout & 200x500 cards) */}
      <main className="movies-section">
        <div className="movies-grid">
          {filteredEvent.map((item) => (
            <div key={item.id} className="movie-card">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="movie-image"
                style={{ width: '200px', height: '500px' }}
              />
              <button
                type="button"
                className="btn-watch"
                onClick={() => handleWatchClick(item)}
              >
                Watch
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Event;