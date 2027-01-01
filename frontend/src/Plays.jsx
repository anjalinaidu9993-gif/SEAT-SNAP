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
const makePlayPoster = (title, tag, accent = '#ff5722') =>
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
      <text x="89" y="45" fill="#ffffff" font-family="Arial, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">PLAYS / MUSIC</text>
      <text x="200" y="275" fill="#ffffff" font-family="Arial, sans-serif" font-size="24" font-weight="bold" text-anchor="middle">${title}</text>
      <text x="200" y="320" fill="#b0b4c0" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">${tag}</text>
      <text x="200" y="545" fill="#8c909e" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">Paste direct image URL in Plays.jsx</text>
    </svg>`
  )}`;

const getPlayImageUrl = (item) =>
  normalizeImageUrl(item.imageUrl) ||
  makePlayPoster(item.title, item.genre || 'Music Track');

const Plays = ({
  onNavigateToLogin,
  onNavigateToNextPage,
  onNavigateToStream,
  onNavigateToEvent,
  onNavigateToSports,
  onBack,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Plays');
  const [selectedLocation, setSelectedLocation] = useState('hyderbad');

  // ── LOCATIONS (Radio Buttons) ─────────────────────────────────────────────
  const locationsList = [
    'hyderbad', 'bangalore', 'pune',
    'chennai', 'kolkata', 'mumbai', 'delhi'
  ];

  // ── PLAYS / SONGS LIST (5 Songs) ──────────────────────────────────────────
  // Clicking "Watch" opens NextPage with that exact song's details & language.
  const playsList = [
    {
      id: 1,
      title: 'Boom Boom (From "Dude")',
      imageUrl: 'https://i.ytimg.com/vi/5JoPeWHkKJg/maxresdefault.jpg',
      status: '🎵 Trending Telugu Song • Movie: Dude',
      cast: 'Pradeep Ranganathan, Mamitha Baiju • Singer: Sai Abhyankkar',
      director: 'Sai Abhyankkar (Music) • Dir. Keerthiswaran',
      duration: '3m 45s',
      genre: 'Telugu Movie Song, Dance Pop',
      certificate: 'U',
      description: 'High-energy Telugu chartbuster "Boom Boom" from the movie Dude composed and sung by Sai Abhyankkar.',
      languages: ['telugu'],
      watchUrl: 'https://www.youtube.com/watch?v=5JoPeWHkKJg'
    },
    {
      id: 2,
      title: 'Amsham',
      imageUrl: 'https://i.ytimg.com/vi/r8iPHiciQd0/maxresdefault.jpg',
      status: '🎵 Trending Malayalam Song • Official Track',
      cast: 'Aksomaniac, M.H.R, Bhumi, Circle Tone',
      director: 'Aksomaniac (Aron Kollassani Selestin)',
      duration: '3m 30s',
      genre: 'Malayalam Indie, Hip-Hop / Soul',
      certificate: 'U',
      description: 'Soulful and viral Malayalam track "Amsham" by Aksomaniac featuring M.H.R, Bhumi, and Circle Tone.',
      languages: ['malayalam'],
      watchUrl: 'https://www.youtube.com/watch?v=r8iPHiciQd0'
    },
    {
      id: 3,
      title: 'Pookkal Pookkum (Malayalam)',
      imageUrl: 'https://i.ytimg.com/vi/JXmMgsZFenE/maxresdefault.jpg',
      status: '🎵 Evergreen Melody • Malayalam Version',
      cast: 'K.S. Harisankar (Malayalam Rendition) • Orig: Roop Kumar Rathod, Harini',
      director: 'G.V. Prakash Kumar (Music)',
      duration: '5m 10s',
      genre: 'Romantic Melody, Acoustic Cover',
      certificate: 'U',
      description: 'Melodious Malayalam rendition of the beloved romantic track "Pookkal Pookkum".',
      languages: ['malayalam'],
      watchUrl: 'https://www.youtube.com/watch?v=JXmMgsZFenE'
    },
    {
      id: 4,
      title: 'Rathinamo (Female Version)',
      imageUrl: 'https://i.ytimg.com/vi/GTDJcvAcQAw/maxresdefault.jpg',
      status: '🎵 Female Version • Featured Melody',
      cast: 'Tanisha Gnanavel (Vocals)',
      director: 'Saurav Srisan (Music & Lyrics)',
      duration: '3m 50s',
      genre: 'Romantic Melody, Indie Pop',
      certificate: 'U',
      description: 'Soothing female version of "Rathinamo" sung by Tanisha Gnanavel with music composed by Saurav Srisan.',
      languages: ['malayalam'],
      watchUrl: 'https://www.youtube.com/watch?v=GTDJcvAcQAw'
    },
    {
      id: 5,
      title: "You're My Hangova (From \"DC\")",
      imageUrl: 'https://i.ytimg.com/vi/wc8XNJ2x1Xs/maxresdefault.jpg',
      status: '🎵 Trending Tamil Song • Movie: DC',
      cast: 'Anirudh Ravichander, Arjun Chandy • Starring: Lokesh Kanagaraj, Wamiqa Gabbi',
      director: 'Anirudh Ravichander (Music) • Lyrics: Heisenberg',
      duration: '3m 40s',
      genre: 'Tamil Movie Song, Electronic Rock',
      certificate: 'U',
      description: 'Electrifying Tamil track "Hangova (You\'re My Hangover)" from DC composed and sung by Anirudh Ravichander.',
      languages: ['tamil'],
      watchUrl: 'https://www.youtube.com/watch?v=wc8XNJ2x1Xs'
    }
  ];

  // ── Filter by search ──────────────────────────────────────────────────────
  const filteredPlays = playsList.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (item.genre && item.genre.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (item.cast && item.cast.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleWatchClick = (playItem) => {
    if (onNavigateToNextPage) {
      onNavigateToNextPage({
        ...playItem,
        imageUrl: getPlayImageUrl(playItem),
        isPlays: true,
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
            placeholder="Search for Songs, Plays, Artists..."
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
                  name="plays-location"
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

      {/* 3. PLAYS / SONGS GRID (Reuses exact displayuser layout & 200x500 cards) */}
      <main className="movies-section">
        <div className="movies-grid">
          {filteredPlays.map((item) => (
            <div key={item.id} className="movie-card">
              <img
                key={item.imageUrl || item.id}
                src={getPlayImageUrl(item)}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = makePlayPoster(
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

export default Plays;
