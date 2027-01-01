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
const makeStreamPoster = (title, tag, accent = '#ff5722') =>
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
      <text x="200" y="545" fill="#8c909e" font-family="Arial, sans-serif" font-size="13" text-anchor="middle">Paste direct image URL in Stream.jsx</text>
    </svg>`
  )}`;

const getStreamImageUrl = (item) =>
  normalizeImageUrl(item.imageUrl) ||
  makeStreamPoster(item.title, item.genre || 'Stream HD');

const Stream = ({ onNavigateToLogin, onNavigateToNextPage, onNavigateToEvent, onNavigateToPlays, onNavigateToSports, onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Stream');
  const [selectedLocation, setSelectedLocation] = useState('hyderbad');

  // ── LOCATIONS (Radio Buttons) ─────────────────────────────────────────────
  const locationsList = [
    'hyderbad', 'bangalore', 'pune',
    'chennai', 'kolkata', 'mumbai', 'delhi'
  ];

  // ── STREAMING MEDIA LIST ──────────────────────────────────────────────────
  // Paste your own image URLs, movie details, specific languages, and watchUrl here.
  // Clicking "Watch" opens NextPage with that exact stream movie's details.
  const streamList = [
    {
      id: 1,
      title: 'Kalki 2898 AD',
      // Paste your direct image URL inside the quotes (e.g. 'https://.../poster.jpg')
      imageUrl: 'https://m.media-amazon.com/images/M/MV5BMTM3ZGUwYTEtZTI5NS00ZmMyLTk2YmQtMWU4YjlhZTI3NjRjXkEyXkFqcGc@._V1_.jpg',
      status: '⭐ 8.7/10 • Streaming in 4K Ultra HD',
      cast: 'Prabhas, Amitabh Bachchan, Kamal Haasan, Deepika Padukone',
      director: 'Nag Ashwin',
      duration: '3h 00m',
      genre: 'Sci-Fi, Action, Mythology',
      certificate: 'UA',
      description: 'Set in a dystopian future of 2898 AD, a modern-day avatar of Vishnu descends to protect the world from dark forces.',
      languages: ['telugu', 'Hindi', 'tamil', 'kannada', 'malayalam', 'english'],
      watchUrl: 'https://www.primevideo.com'
    },
    {
      id: 2,
      title: 'RRR',
      // Paste your direct image URL inside the quotes
      imageUrl: 'https://m.media-amazon.com/images/M/MV5BNWMwODYyMjQtMTczMi00NTQ1LWFkYjItMGJhMWRkY2E3NDAyXkEyXkFqcGc@._V1_.jpg',
      status: '⭐ 9.1/10 • Streaming in Dolby Atmos',
      cast: 'N. T. Rama Rao Jr., Ram Charan, Ajay Devgn, Alia Bhatt',
      director: 'S. S. Rajamouli',
      duration: '3h 07m',
      genre: 'Action, Drama, Period',
      certificate: 'UA',
      description: 'A fearless revolutionary and an officer in the British force forge an unforgettable friendship in 1920s India.',
      languages: ['telugu', 'Hindi', 'tamil', 'malayalam', 'english'],
      watchUrl: 'https://www.netflix.com'
    },
    {
      id: 3,
      title: 'Kantara',
      // Paste your direct image URL inside the quotes
      imageUrl: 'https://i.pinimg.com/736x/07/b4/06/07b406902a2641468c8b6f7c20bb9d91.jpg',
      status: '⭐ 9.4/10 • Streaming Now',
      cast: 'Rishab Shetty, Sapthami Gowda, Kishore, Achyuth Kumar',
      director: 'Rishab Shetty',
      duration: '2h 28m',
      genre: 'Action, Drama, Thriller',
      certificate: 'UA',
      description: 'A conflict between villagers and forest authorities awakens ancient folklore and spiritual traditions.',
      languages: ['kannada', 'telugu', 'Hindi', 'tamil', 'malayalam'],
      watchUrl: 'https://www.primevideo.com'
    },
    {
      id: 4,
      title: 'Vikram',
      // Paste your direct image URL inside the quotes
      imageUrl: 'https://i.pinimg.com/736x/83/72/da/8372da30db0bf65e0623d48694ff0b20.jpg',
      status: '⭐ 8.9/10 • HD Stream Available',
      cast: 'Kamal Haasan, Vijay Sethupathi, Fahadh Faasil, Suriya',
      director: 'Lokesh Kanagaraj',
      duration: '2h 55m',
      genre: 'Action, Crime, Thriller',
      certificate: 'UA',
      description: 'A special investigator uncovers a massive drug syndicate while probing a string of mysterious masked murders.',
      languages: ['tamil', 'telugu', 'Hindi', 'malayalam'],
      watchUrl: 'https://www.hotstar.com'
    },
    {
      id: 5,
      title: 'Pushpa: The Rise',
      // Paste your direct image URL inside the quotes
      imageUrl: 'https://www.bollywoodhungama.com/wp-content/uploads/2021/01/Pushpa-The-Rise-Part-1.jpg',
      status: '⭐ 8.6/10 • Trending Stream',
      cast: 'Allu Arjun, Rashmika Mandanna, Fahadh Faasil',
      director: 'Sukumar',
      duration: '2h 59m',
      genre: 'Action, Crime, Drama',
      certificate: 'UA',
      description: 'A labourer rises through the ranks of a red sandalwood smuggling syndicate in the Seshachalam hills.',
      languages: ['telugu', 'Hindi', 'tamil', 'kannada', 'malayalam'],
      watchUrl: 'https://www.primevideo.com'
    },
    {
      id: 6,
      title: 'Manjummel Boys',
      // Paste your direct image URL inside the quotes
      imageUrl: 'https://i.pinimg.com/564x/7c/c6/9e/7cc69e9a6fafe9c0d6351ecb8e36f52e.jpg',
      status: '⭐ 9.2/10 • Streaming in HD',
      cast: 'Soubin Shahir, Sreenath Bhasi, Balu Varghese, Ganapathi',
      director: 'Chidambaram',
      duration: '2h 15m',
      genre: 'Adventure, Survival, Thriller',
      certificate: 'U',
      description: 'A group of friends on vacation in Kodaikanal must rescue one of their own from the treacherous Guna Caves.',
      languages: ['malayalam', 'tamil', 'telugu', 'Hindi'],
      watchUrl: 'https://www.hotstar.com'
    }
    // ⬇️ Paste more stream links, images, and movie details here as needed!
  ];

  // ── Filter by search ──────────────────────────────────────────────────────
  const filteredStreams = streamList.filter((m) =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (m.genre && m.genre.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (m.cast && m.cast.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleWatchClick = (streamItem) => {
    if (onNavigateToNextPage) {
      onNavigateToNextPage({
        ...streamItem,
        imageUrl: getStreamImageUrl(streamItem),
        isStream: true,
        selectedLocation,
      });
    }
  };

  const handleCategoryClick = (item) => {
    setActiveCategory(item);
    if (item === 'Movies' && onBack) {
      onBack(); // Navigate back to Movies / displayuser
    } else if (item === 'Event' && onNavigateToEvent) {
      onNavigateToEvent();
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
            placeholder="Search for Streams, Series, Movies..."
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
                  name="stream-location"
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
          {filteredStreams.map((item) => (
            <div key={item.id} className="movie-card">
              <img
                key={item.imageUrl || item.id}
                src={getStreamImageUrl(item)}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = makeStreamPoster(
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

export default Stream;
