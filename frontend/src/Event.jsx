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
      <text x="89" y="45" fill="#ffffff" font-family="Arial, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">LIVE EVENT</text>
      <text x="200" y="275" fill="#ffffff" font-family="Arial, sans-serif" font-size="26" font-weight="bold" text-anchor="middle">${title}</text>
      <text x="200" y="320" fill="#b0b4c0" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">${tag}</text>
      <text x="200" y="545" fill="#8c909e" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">Paste direct image URL in Event.jsx</text>
    </svg>`
  )}`;

const getEventImageUrl = (item) =>
  normalizeImageUrl(item.imageUrl) ||
  makeEventPoster(item.title, item.genre || 'Live Event');

const Event = ({
  onNavigateToLogin,
  onNavigateToNextPage,
  onNavigateToStream,
  onNavigateToPlays,
  onNavigateToSports,
  onBack,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Event');
  const [selectedLocation, setSelectedLocation] = useState('hyderbad');

  // ── LOCATIONS (Radio Buttons) ─────────────────────────────────────────────
  const locationsList = [
    'hyderbad', 'bangalore', 'pune',
    'chennai', 'kolkata', 'mumbai', 'delhi'
  ];

  // ── EVENTS LIST ───────────────────────────────────────────────────────────
  // Paste your own event image URLs, details, specific languages, and watchUrl here.
  // Clicking "Watch" opens NextPage with that exact event's details.
  const eventList = [
    {
      id: 1,
      title: 'Arijit Singh Live Concert',
      // Paste your direct image URL inside the quotes
      imageUrl: 'https://m.media-amazon.com/images/I/71nIl1Vk3hL.jpg',
      status: '⭐ 9.6/10 • Live Music Concert',
      cast: 'Arijit Singh & Live Symphony Band',
      director: 'SeatSnap Live Events',
      duration: '3h 00m',
      genre: 'Music Concert, Live Show',
      certificate: 'U',
      description: 'An unforgettable evening of soulful Bollywood and indie hits performed live on stage.',
      languages: ['Hindi', 'Bengali', 'punjabi'],
      watchUrl: 'https://in.bookmyshow.com/explore/events'
    },
    {
      id: 2,
      title: 'Zakir Khan Stand-Up Special',
      // Paste your direct image URL inside the quotes
      imageUrl: 'https://thumbs.dreamstime.com/b/stand-up-comedy-night-live-show-poster-design-template-standup-microphone-fire-blue-background-hot-jokes-roast-concept-165514759.jpg',
      status: '⭐ 9.3/10 • Selling Fast',
      cast: 'Zakir Khan',
      director: 'OML Entertainment',
      duration: '1h 45m',
      genre: 'Comedy, Stand-Up',
      certificate: '16+',
      description: 'Brand-new live stand-up comedy tour packed with relatable stories and humor.',
      languages: ['Hindi'],
      watchUrl: 'https://in.bookmyshow.com/explore/events'
    },
    {
      id: 3,
      title: 'Sunburn Arena Festival',
      // Paste your direct image URL inside the quotes
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd0oB65rl47vN34X89PT8pR-0oXY6XVqfEHldJ7TfaUg&s=10',
      status: '⭐ 8.9/10 • Weekend Music Festival',
      cast: 'International & Indian EDM Headliners',
      director: 'Percept Live',
      duration: '5h 00m',
      genre: 'EDM, Music Festival',
      certificate: '18+',
      description: 'High-energy electronic dance music arena featuring world-class visuals and sound.',
      languages: ['english', 'Hindi'],
      watchUrl: 'https://in.bookmyshow.com/explore/events'
    },
    {
      id: 4,
      title: 'Devi Sri Prasad (DSP) Live',
      // Paste your direct image URL inside the quotes
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB4gGRIEzrlOw8W2muQMJnsM3fzbaR4qRHLg7StP5AyQ&s=10',
      status: '⭐ 9.4/10 • Mega Tour',
      cast: 'Devi Sri Prasad, Live Singers & Dancers',
      director: 'DSP Live Productions',
      duration: '3h 30m',
      genre: 'Music Concert, South Indian Live',
      certificate: 'U',
      description: 'Rockstar DSP brings chartbuster Telugu and Tamil hits live with dazzling stage production.',
      languages: ['telugu', 'tamil', 'Hindi'],
      watchUrl: 'https://in.bookmyshow.com/explore/events'
    },
    {
      id: 5,
      title: 'Lollapalooza India Showcase',
      // Paste your direct image URL inside the quotes
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHH3gCtZTYvUrdAS5OUiIlirJHeHtbFPvDri8D_hpYPw&s=10',
      status: '⭐ 9.0/10 • Multi-Stage Festival',
      cast: 'Multi-Genre Global & Indie Artists',
      director: 'BookMyShow Live',
      duration: '6h 00m',
      genre: 'Festival, Rock, Pop, Indie',
      certificate: 'U',
      description: 'A full-day multi-stage music and arts festival celebrating global and local talent.',
      languages: ['english', 'Hindi', 'tamil', 'kannada'],
      watchUrl: 'https://in.bookmyshow.com/explore/events'
    },
    {
      id: 6,
      title: 'Karthik Live Unplugged',
      // Paste your direct image URL inside the quotes
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaoXCuG238rjaIPddKGB7HMJlOE5DZcWPlbqT5UnZfcA&s',
      status: '⭐ 9.1/10 • Acoustic Night',
      cast: 'Singer Karthik & Acoustic Ensemble',
      director: 'SouthStage Live',
      duration: '2h 30m',
      genre: 'Music, Acoustic, Melody',
      certificate: 'U',
      description: 'An intimate unplugged musical night of timeless Telugu, Tamil, and Malayalam melodies.',
      languages: ['tamil', 'telugu', 'malayalam'],
      watchUrl: 'https://in.bookmyshow.com/explore/events'
    }
    // ⬇️ Paste more event image URLs and details here as needed!
  ];

  // ── Filter by search ──────────────────────────────────────────────────────
  const filteredEvents = eventList.filter((ev) =>
    ev.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (ev.genre && ev.genre.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (ev.cast && ev.cast.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleWatchClick = (eventItem) => {
    if (onNavigateToNextPage) {
      onNavigateToNextPage({
        ...eventItem,
        imageUrl: getEventImageUrl(eventItem),
        isEvent: true,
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
    } else if (item === 'Plays' && onNavigateToPlays) {
      onNavigateToPlays();
    } else if (item === 'Sports' && onNavigateToSports) {
      onNavigateToSports();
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
            placeholder="Search for Events, Concerts, Shows..."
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
                  name="event-location"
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

      {/* 3. EVENTS GRID (Reuses exact displayuser layout & 200x500 cards) */}
      <main className="movies-section">
        <div className="movies-grid">
          {filteredEvents.map((item) => (
            <div key={item.id} className="movie-card">
              <img
                key={item.imageUrl || item.id}
                src={getEventImageUrl(item)}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = makeEventPoster(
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

export default Event;
