import React, { useState } from 'react';
import './displayuser.css';

const DisplayUser = ({ onNavigateToLogin, onNavigateToNextPage, onNavigateToStream, onNavigateToEvent, onNavigateToPlays, onNavigateToSports }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Movies');
  const [selectedLocation, setSelectedLocation] = useState('hyderbad');

  // ── LOCATIONS (Radio Buttons) ─────────────────────────────────────────────
  const locationsList = [
    'hyderbad', 'bangalore', 'pune',
    'chennai', 'kolkata', 'mumbai', 'delhi'
  ];

  // ── MOVIE LIST with each movie's own details, Watch URL, and specific languages ──
  const movieList = [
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
      cast: 'Chaithra Achar, Charan Lakkaraju, Surya Raj Veerabathini, Ramesh Indira',
      director: 'Kirtan Nadagouda',
      duration: '2h 28m',
      genre: 'Horror, Thriller',
      certificate: 'UA',
      description: 'A chilling horror-thriller directed by Kirtan Nadagouda.',
      languages: ['telugu', 'tamil', 'kannada', 'Hindi'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/418/ET00509047'
    },
    {
      id: 3,
      title: 'Ranabaali',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MTUzSysgTGlrZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00483565-yursfrjwxw-portrait.jpg',
      status: '⭐ 153K+ Likes • Upcoming Release',
      cast: 'Vijay Deverakonda, Rashmika Mandanna, Arnold Vosloo',
      director: 'Rahul Sankrityan',
      duration: '2h 40m',
      genre: 'Action, Drama, Period',
      certificate: 'UA',
      description: 'A grand period action drama starring Vijay Deverakonda and Rashmika Mandanna.',
      languages: ['telugu', 'Hindi', 'tamil', 'kannada', 'malayalam'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/ranabaali/ET00483565'
    },

    // ── ROW 2 ──
    {
      id: 4,
      title: 'Varsham',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@re-release-tag.png,lx-N6,t-false,lfo-top_right,w-180,l-end/et00312314-uakhmerwbn-portrait.jpg',
      status: '⭐ 9.8/10 (19.5K+ Votes) • Re-Release',
      cast: 'Prabhas, Trisha Krishnan, Gopichand',
      director: 'Sobhan',
      duration: '2h 39m',
      genre: 'Action, Romance',
      certificate: 'U',
      description: 'Classic Telugu romantic action blockbuster re-releasing in theatres.',
      languages: ['telugu'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/varsham/ET00312314'
    },
    {
      id: 5,
      title: 'Dorothy',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS8xMCAgMjYuNEsrIFZvdGVz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00518039-vnavfdcfae-portrait.jpg',
      status: '⭐ 9.0/10 (26.4K+ Votes) • Now Showing',
      cast: 'Keerthy Suresh, Sananth Kumar, Rishikanth Rajendran',
      director: 'Karthik Subbaraj',
      duration: '2h 15m',
      genre: 'Adventure, Crime, Drama, Romantic',
      certificate: 'UA',
      description: 'A Tamil adventure crime drama directed by Karthik Subbaraj.',
      languages: ['tamil'],
      watchUrl: 'https://in.bookmyshow.com/movies/chennai/dorothy/ET00518039'
    },
    {
      id: 6,
      title: 'Tom and Jerry: Forbidden Compass',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-Ni44LzEwICAxOTArIFZvdGVz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00518916-bvrpypbdyr-portrait.jpg',
      status: '⭐ 6.8/10 (190+ Votes) • Now Showing',
      cast: 'Tom, Jerry (Animated Feature)',
      director: 'Zhang Gang',
      duration: '1h 39m',
      genre: 'Action, Adventure, Animation, Comedy, Family',
      certificate: 'U',
      description: 'Tom and Jerry embark on an animated magical compass adventure.',
      languages: ['english', 'Hindi'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/tom-and-jerry-forbidden-compass/ET00518916'
    },

    // ── ROW 3 ──
    {
      id: 7,
      title: 'Garividi Lakshmi',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS42LzEwICA1LjVLKyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00520562-wbnzhqadxq-portrait.jpg',
      status: '⭐ 9.6/10 (5.5K+ Votes) • Now Showing',
      cast: 'Anandhi, Rag Mayur, Vijaya Krishna Naresh, Raasi',
      director: 'Gowri Naidu Jammu',
      duration: '2h 21m',
      genre: 'Biography, Drama, Musical',
      certificate: 'U',
      description: 'Biographical musical drama tracing the life of North Andhra folk and Burrakatha singer Garividi Lakshmi.',
      languages: ['telugu'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/garividi-lakshmi/ET00520562'
    },
    {
      id: 8,
      title: 'Mufasa: The Lion King',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC40LzEwICA4MC4ySysgVm90ZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end:l-image,i-discovery-catalog@@icons@@re-release-tag.png,lx-N6,t-false,lfo-top_right,w-180,l-end/et00396541-sddjcpeqhu-portrait.jpg',
      status: '⭐ 8.4/10 (80.2K+ Votes) • Re-Release',
      cast: 'Aaron Pierre, Kelvin Harrison Jr., Seth Rogen, Mahesh Babu (Telugu), Aryan Khan (Hindi)',
      director: 'Barry Jenkins',
      duration: '1h 58m',
      genre: 'Adventure, Animation, Drama, Family',
      certificate: 'U',
      description: 'An orphaned cub named Mufasa rises to become the legendary king of the Pride Lands.',
      languages: ['english', 'Hindi', 'tamil', 'telugu'],
      watchUrl: 'https://in.bookmyshow.com/movies/hyderabad/mufasa-the-lion-king/ET00396541'
    },
    {
      id: 9,
      title: 'Shabari',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS43LzEwICAzMDArIFZvdGVz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00522437-npveeuyvyd-portrait.jpg',
      status: '⭐ 9.7/10 (300+ Votes) • Now Showing',
      cast: 'Samarth Ramesh, Kruthika Gowda, Dhanvi Chinnu, M.K. Mata',
      director: 'Orata Shri',
      duration: '2h 25m',
      genre: 'Action, Drama',
      certificate: 'UA',
      description: 'A gripping Kannada action drama directed by Orata Shri.',
      languages: ['kannada'],
      watchUrl: 'https://in.bookmyshow.com/movies/bengaluru/shabari/ET00522437'
    },
    {
      id: 10,
      title: 'Bail',
      imageUrl: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC,e-usm-2-2-0.5-0.008:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS4yLzEwICA0LjNLKyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00517163-nhfpnnsfdt-portrait.jpg',
      status: '⭐ 9.2/10 (4.3K+ Votes) • Now Showing',
      cast: 'Shiva Rajkumar, P. Sai Kumar, Jayaram, Sangeetha Krish, Dheekshith Shetty',
      director: 'Pavan Wadeyar',
      duration: '2h 39m',
      genre: 'Action, Drama',
      certificate: 'UA',
      description: 'Kannada action drama starring Shiva Rajkumar and directed by Pavan Wadeyar.',
      languages: ['kannada'],
      watchUrl: 'https://in.bookmyshow.com/movies/bengaluru/bail/ET00517163'
    }
  ];

  // ── Filter by search ──────────────────────────────────────────────────────
  const filteredMovies = movieList.filter((m) =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (m.genre && m.genre.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (m.cast && m.cast.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleWatchClick = (movie) => {
    if (onNavigateToNextPage) {
      onNavigateToNextPage({
        ...movie,
        selectedLocation,
      });
    }
  };

  // ── Handle Sub-Navbar Category Click (Stream / Event) ───────────────────
  const handleCategoryClick = (item) => {
    setActiveCategory(item);
    if (item.toLowerCase() === 'stream') {
      if (typeof onNavigateToStream === 'function') {
        onNavigateToStream();
      } else {
        console.error('onNavigateToStream prop is not provided or not a function!');
      }
    } else if (item.toLowerCase() === 'event') {
      if (typeof onNavigateToEvent === 'function') {
        onNavigateToEvent();
      } else {
        console.error('onNavigateToEvent prop is not provided or not a function!');
      }
    } else if (item.toLowerCase() === 'plays') {
      if (typeof onNavigateToPlays === 'function') {
        onNavigateToPlays();
      } else {
        console.error('onNavigateToPlays prop is not provided or not a function!');
      }
    } else if (item.toLowerCase() === 'sports') {
      if (typeof onNavigateToSports === 'function') {
        onNavigateToSports();
      } else {
        console.error('onNavigateToSports prop is not provided or not a function!');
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
                referrerPolicy="no-referrer"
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
