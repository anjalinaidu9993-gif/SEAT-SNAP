import React, { useState } from 'react';
import './displayuser.css'; // Reuses the exact same CSS as displayuser

// Unwraps Google Images links (imgres?imgurl=...) and trims spaces
const normalizeImageUrl = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    const imgUrlParam = parsed.searchParams.get('imgurl');
    if (imgUrlParam) return imgUrlParam;
  } catch {
    // Allow relative paths or data URIs as-is
  }
  return trimmed;
};

// Clean fallback poster generator (used when imageUrl is empty or blocked by a website)
const makeSportsPoster = (title, tag, accent = '#ff5722') =>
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
      <text x="89" y="45" fill="#ffffff" font-family="Arial, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">LIVE SPORTS</text>
      <text x="200" y="275" fill="#ffffff" font-family="Arial, sans-serif" font-size="24" font-weight="bold" text-anchor="middle">${title}</text>
      <text x="200" y="320" fill="#b0b4c0" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">${tag}</text>
      <text x="200" y="545" fill="#8c909e" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">Paste direct image URL in Sports.jsx</text>
    </svg>`
  )}`;

const getSportsImageUrl = (item) =>
  normalizeImageUrl(item.imageUrl) ||
  makeSportsPoster(item.title, item.genre || 'Live Sports');

const Sports = ({
  onNavigateToLogin,
  onNavigateToNextPage,
  onNavigateToStream,
  onNavigateToEvent,
  onNavigateToPlays,
  onBack,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Sports');
  const [selectedLocation, setSelectedLocation] = useState('hyderbad');

  // ── LOCATIONS (Radio Buttons) ─────────────────────────────────────────────
  const locationsList = [
    'hyderbad', 'bangalore', 'pune',
    'chennai', 'kolkata', 'mumbai', 'delhi'
  ];

  // ── SPORTS LIST (7 Sports) ────────────────────────────────────────────────
  // Clicking "Watch" opens NextPage with that exact sport's details & languages.
  const sportsList = [
    {
      id: 1,
      title: 'Chessboard Grandmaster Open',
      imageUrl: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=800&q=80',
      status: '🏆 9.5/10 • Classical & Rapid Chess Tournament',
      cast: 'D. Gukesh, R. Praggnanandhaa, Viswanathan Anand, Arjun Erigaisi',
      director: 'All India Chess Federation (AICF)',
      duration: '4h 00m',
      genre: 'Chessboard, Strategy, Indoor Championship',
      certificate: 'U',
      description: 'Live championship rounds across classical and blitz chessboard formats featuring top grandmasters.',
      languages: ['english', 'Hindi', 'tamil', 'telugu'],
      watchUrl: 'https://www.chess.com/events'
    },
    {
      id: 2,
      title: 'Football Super League',
      imageUrl: 'https://images.unsplash.com/photo-1759674804375-3d0c038a0a6a?auto=format&fit=crop&w=800&q=80',
      status: '⚽ 9.2/10 • Live Stadium Match',
      cast: 'Sunil Chhetri, Lallianzuala Chhangte, Gurpreet Singh Sandhu',
      director: 'Indian Super League (ISL)',
      duration: '2h 00m',
      genre: 'Football, Stadium Match',
      certificate: 'U',
      description: 'High-intensity 90-minute football clash under the floodlights with live fan zone and commentary.',
      languages: ['english', 'Hindi', 'Bengali', 'malayalam'],
      watchUrl: 'https://www.indiansuperleague.com'
    },
    {
      id: 3,
      title: 'Badminton India Open',
      imageUrl: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80',
      status: '🏸 9.1/10 • Super 750 Court Finals',
      cast: 'PV Sindhu, Lakshya Sen, Satwiksairaj Rankireddy, Chirag Shetty',
      director: 'Badminton Association of India (BAI)',
      duration: '3h 00m',
      genre: 'Badminton, Indoor Court Championship',
      certificate: 'U',
      description: 'Fast-paced singles and doubles badminton finals showcasing world-class smashes and rallies.',
      languages: ['english', 'Hindi', 'telugu', 'tamil'],
      watchUrl: 'https://bwfworldtour.bwfbadminton.com'
    },
    {
      id: 4,
      title: 'Cricket T20 Premier Clash',
      imageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
      status: '🏏 9.8/10 • Selling Fast',
      cast: 'Rohit Sharma, Virat Kohli, Jasprit Bumrah, Suryakumar Yadav',
      director: 'BCCI Live Stadium Events',
      duration: '4h 00m',
      genre: 'Cricket, T20 Stadium Match',
      certificate: 'U',
      description: 'Thrilling T20 cricket showdown featuring power-packed batting, yorkers, and electric stadium atmosphere.',
      languages: ['Hindi', 'english', 'telugu', 'tamil', 'kannada'],
      watchUrl: 'https://www.bcci.tv'
    },
    {
      id: 5,
      title: 'Volleyball Pro League',
      imageUrl: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=800&q=80',
      status: '🏐 8.8/10 • Prime Arena Match',
      cast: 'Ashwal Rai, Jerome Vinith, Amit Gulia',
      director: 'Prime Volleyball League (PVL)',
      duration: '2h 15m',
      genre: 'Volleyball, Indoor Arena',
      certificate: 'U',
      description: 'Explosive 5-set indoor volleyball action featuring towering spikes, blocks, and super serves.',
      languages: ['english', 'Hindi', 'malayalam', 'tamil', 'telugu'],
      watchUrl: 'https://www.primevolleyballleague.com'
    },
    {
      id: 6,
      title: 'Basketball Pro Cup',
      imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
      status: '🏀 9.0/10 • Arena Championship',
      cast: 'Amjyot Singh, Vishesh Bhriguvanshi, Muin Bek Hafeez',
      director: 'Basketball Federation of India (BFI)',
      duration: '2h 30m',
      genre: 'Basketball, Arena League',
      certificate: 'U',
      description: 'End-to-end basketball action with slam dunks, three-pointers, and buzzer-beater finishes.',
      languages: ['english', 'Hindi', 'punjabi'],
      watchUrl: 'https://www.fiba.basketball'
    },
    {
      id: 7,
      title: 'Kabaddi Pro Championship',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/KAbaddi.jpg',
      status: '🤼 9.6/10 • Mat Battle Live',
      cast: 'Pardeep Narwal, Pawan Sehrawat, Naveen Kumar, Fazel Atrachali',
      director: 'Pro Kabaddi League (PKL)',
      duration: '2h 00m',
      genre: 'Kabaddi, Contact Arena Sport',
      certificate: 'U',
      description: 'Adrenaline-pumping Kabaddi showdown featuring super raids, thigh holds, and last-second all-outs.',
      languages: ['Hindi', 'telugu', 'tamil', 'kannada'],
      watchUrl: 'https://www.prokabaddi.com'
    }
  ];

  // ── Filter by search ──────────────────────────────────────────────────────
  const filteredSports = sportsList.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (item.genre && item.genre.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (item.cast && item.cast.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleWatchClick = (sportItem) => {
    if (onNavigateToNextPage) {
      onNavigateToNextPage({
        ...sportItem,
        imageUrl: getSportsImageUrl(sportItem),
        isSports: true,
        selectedLocation,
      });
    }
  };

  const handleCategoryClick = (item) => {
    setActiveCategory(item);
    if (item === 'Movies' && onBack) {
      onBack();
    } else if (item === 'Stream' && onNavigateToStream) {
      onNavigateToStream();
    } else if (item === 'Event' && onNavigateToEvent) {
      onNavigateToEvent();
    } else if (item === 'Plays' && onNavigateToPlays) {
      onNavigateToPlays();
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
            placeholder="Search for Sports, Cricket, Football..."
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
                  name="sports-location"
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

      {/* 3. SPORTS GRID (Reuses exact displayuser layout & 200x500 cards) */}
      <main className="movies-section">
        <div className="movies-grid">
          {filteredSports.map((item) => (
            <div key={item.id} className="movie-card">
              <img
                key={item.imageUrl || item.id}
                src={getSportsImageUrl(item)}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = makeSportsPoster(
                    item.title,
                    item.genre || 'Image blocked / invalid URL'
                  );
                }}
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

export default Sports;
