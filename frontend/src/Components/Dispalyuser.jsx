import React, { useState } from 'react';
import './displayuser.css';

const DisplayUser = ({ onNavigateToLogin, onNavigateToNextPage, onNavigateToStream }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Movies');
  const [selectedLocation, setSelectedLocation] = useState('hyderbad');

  // ── LOCATIONS (Radio Buttons) ─────────────────────────────────────────────
  const locationsList = [
    'hyderbad', 'bangalore', 'pune',
    'chennai', 'kolkata', 'mumbai', 'delhi'
  ];

  // ── MOVIE LIST with each movie's own details, Watch URL, and specific languages ──
  const [movieList, setMovieList] = useState([
    // ── ROW 1 ──
    {
      id: 1,
      title: 'Namit Malhotra’s Ramayana',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-NDUwSysgTGlrZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00451914-znvcyrkyzf-portrait.jpg',
      status: '⭐ 450K+ Likes • In Cinemas 5 Nov 2026',
      cast: 'Ranbir Kapoor, Sai Pallavi, Yash, Sunny Deol',
      director: 'Nitesh Tiwari',
      duration: '3h 15m',
      genre: 'Action, Adventure, Mythological',
      certificate: 'UA',
      description: 'An epic mythological retelling crafted for IMAX 3D and Dolby Cinema.',
      languages: ['Hindi', 'telugu', 'tamil', 'kannada', 'malayalam', 'english'],
      watchUrl: 'https://in.bookmyshow.com/movies/bengaluru/namit-malhotras-ramayana/ET00451914'
    },
    {
      id: 2,
      title: '418',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC4xLzEwICAxMC43SysgVm90ZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00509047-mjftsqypsj-portrait.jpg',
      status: '⭐ 8.1/10 (10.7K+ Votes) • Now Showing',
      cast: 'Movie 418 Cast',
      director: 'Kirtan Nadagouda',
      duration: '2h 25m',
      genre: 'Drama, Thriller',
      certificate: 'UA',
      description: 'This movie was so scary and the concept are too good.',
      languages: ['Hindi', 'english'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/ET00509047'
    },
    {
      id: 3,
      title: 'Ranabali',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MTUzSysgTGlrZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00483565-yursfrjwxw-portrait.jpg',
      status: '⭐ 153K+ Likes • Upcoming Release',
      cast: 'Movie Ranabali Cast',
      director: 'Rahul Sankrityan',
      duration: '2h 35m',
      genre: 'Action, Adventure',
      certificate: 'UA',
      description: 'This Movie is very interest while we are watching',
      languages: ['telugu', 'tamil', 'Hindi'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/ET00483565'
    },

    // ── ROW 2 ──
    {
      id: 4,
      title: 'Varsham',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@re-release-tag.png,lx-N6,t-false,lfo-top_right,w-180,l-end/et00312314-uakhmerwbn-portrait.jpg',
      status: '⭐ 9.8/10 (19.5K+ Votes) • Re-Release',
      cast: 'Movie Varsham Cast',
      director: 'Sobhan',
      duration: '2h 48m',
      genre: 'Action,Romance',
      certificate: 'U',
      description: 'it Action and Romance was gorgeous,it was emotional movie',
      languages: ['telugu', 'kannada', 'tamil'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/ET00312314'
    },
    {
      id: 5,
      title: 'DOROTHY',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS8xMCAgMjYuNEsrIFZvdGVz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00518039-vnavfdcfae-portrait.jpg',
      status: '⭐ 9.0/10 (26.4K+ Votes) • In Cinemas',
      cast: 'Movie DOROTHI Cast',
      director: 'Karthik Subbaraj',
      duration: '2h 15m',
      genre: 'Mystery, Sci-Fi',
      certificate: 'UA',
      description: 'i do not expect from this movie mystery',
      languages: ['english', 'Hindi', 'Bengali'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/ET00518039'
    },
    {
      id: 6,
      title: 'Tom && Jerry',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-Ni44LzEwICAxOTArIFZvdGVz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00518916-bvrpypbdyr-portrait.jpg',
      status: '⭐ 6.8/10 (190+ Votes) • Now Showing',
      cast: 'Movie Tom && Jerry Cast',
      director: 'Zhang Gang',
      duration: '2h 05m',
      genre: 'Comedy,Action',
      certificate: 'U',
      description: 'this movie is best for kids and it was so funny',
      languages: ['Hindi', 'gujarati', 'punjabi'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/ET00518916'
    },

    // ── ROW 3 ──
    {
      id: 7,
      title: 'Garividi Lakshmi',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS42LzEwICA1LjVLKyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00520562-wbnzhqadxq-portrait.jpg',
      status: '⭐ 9.6/10 (5.5K+ Votes) • Now Showing',
      cast: 'Movie Garividi Lakshmi Cast',
      director: '	Gowri Naidu Jammu',
      duration: '2h 30m',
      genre: 'Action, Drama',
      certificate: 'UA',
      description: 'this movie belongs to fear girls and introvert.',
      languages: ['telugu', 'malayalam'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/ET00520562'
    },
    {
      id: 8,
      title: 'MUFASA',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC40LzEwICA4MC4ySysgVm90ZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end:l-image,i-discovery-catalog@@icons@@re-release-tag.png,lx-N6,t-false,lfo-top_right,w-180,l-end/et00396541-sddjcpeqhu-portrait.jpg',
      status: '⭐ 8.4/10 (80.2K+ Votes) • Re-Release',
      cast: 'Movie MUFASA Cast',
      director: '	Barry Jenkins',
      duration: '2h 40m',
      genre: 'Action, Adventure',
      certificate: 'A',
      description: 'this movie was to good ',
      languages: ['tamil', 'telugu', 'Hindi'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/ET00396541'
    },
    {
      id: 9,
      title: 'shabari',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS43LzEwICAzMDArIFZvdGVz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00522437-npveeuyvyd-portrait.jpg',
      status: '⭐ 9.7/10 (300+ Votes) • Now Showing',
      cast: 'Movie shabari Cast',
      director: '	Orata Shri',
      duration: '2h 18m',
      genre: 'Biography, Drama',
      certificate: 'U',
      description: 'so emotional movie.',
      languages: ['english', 'malayalam', 'kannada'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/ET00522437'
    },
    {
      id: 10,
      title: 'BAIL',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS4yLzEwICA0LjNLKyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00517163-nhfpnnsfdt-portrait.jpg',
      status: '⭐ 9.2/10 (4.3K+ Votes) • Now Showing',
      cast: 'Movie BAIL Cast',
      director: 'Pavan Wadeyar',
      duration: '2h 12m',
      genre: 'Action,sci-Fi',
      certificate: 'UA',
      description: 'the movie is good',
      languages: ['Hindi', 'punjabi'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/ET00517163'
    }
  ]);

  // ── Filter by search ──────────────────────────────────────────────────────
  const filteredMovies = movieList.filter((m) =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (m.genre && m.genre.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (m.cast && m.cast.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleWatchClick = (movie) => {
    if (onNavigateToNextPage) {
      onNavigateToNextPage(movie);
    }
  };

  // ── Handle Sub-Navbar Category Click (Stream -> Stream file) ──────────────
  const handleCategoryClick = (item) => {
    setActiveCategory(item);
    if (item.toLowerCase() === 'stream') {
      if (typeof onNavigateToStream === 'function') {
        onNavigateToStream();
      } else {
        console.error('onNavigateToStream prop is not provided or not a function!');
      }
    }
  };

  return (
    <div className="display-container">
      {/* 1. TOP NAVBAR */}
      <header className="top-navbar">
        {/* Logo */}
        <div className="logo-container">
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
            placeholder="Search for Movies..."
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
                  name="location"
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

      {/* 3. MOVIES GRID */}
      <main className="movies-section">
        <div className="movies-grid">
          {filteredMovies.map((movie) => (
            <div key={movie.id} className="movie-card">
              <img
                src={movie.imageUrl}
                alt={movie.title}
                className="movie-image"
                style={{ width: '200px', height: '500px' }}
              />
              <button
                type="button"
                className="btn-watch"
                onClick={() => handleWatchClick(movie)}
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

export default DisplayUser;

















