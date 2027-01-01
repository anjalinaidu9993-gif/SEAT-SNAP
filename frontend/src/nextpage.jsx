import React, { useState, useEffect } from 'react';
import './nextpage.css';

const locations = [
  'hyderbad',
  'bangalore',
  'pune',
  'chennai',
  'kolkata',
  'mumbai',
  'delhi',
];

const NextPage = ({ onBack, onNavigateToBooking, selectedMovie }) => {
  const [selectedLocation, setSelectedLocation] = useState(
    selectedMovie?.selectedLocation || 'bangalore'
  );
  const [selectedLanguages, setSelectedLanguages] = useState([]);

  // Reset chosen languages and sync location whenever a different movie is opened
  useEffect(() => {
    setSelectedLanguages([]);
    if (selectedMovie?.selectedLocation) {
      setSelectedLocation(selectedMovie.selectedLocation);
    }
  }, [selectedMovie?.id, selectedMovie?.title, selectedMovie?.selectedLocation]);

  // Only show the specific languages provided for this movie
  const availableLanguages = Array.isArray(selectedMovie?.languages)
    ? selectedMovie.languages
    : [];

  const movieTitle = selectedMovie?.title || 'Movie Details';
  const movieStatus = selectedMovie?.status || '';
  const movieCastText = selectedMovie?.cast
    ? `Cast: ${selectedMovie.cast}${selectedMovie?.director ? ` • Directed by ${selectedMovie.director}` : ''}`
    : selectedMovie?.director
      ? `Directed by ${selectedMovie.director}`
      : '';
  const movieMetaLine = [
    selectedMovie?.duration,
    selectedMovie?.genre,
    selectedMovie?.certificate,
  ]
    .filter(Boolean)
    .join(' • ');

  const toggleLanguage = (lang) => {
    setSelectedLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  const handleWatchButtonClick = () => {
    if (onNavigateToBooking) {
      onNavigateToBooking({
        ...selectedMovie,
        selectedLocation,
        selectedLanguages,
      });
    }
  };

  return (
    <div className="nextpage-root">
      {/* 1. TOP TITLE BAR (White Background) */}
      <header className="nextpage-header">
        {/* Top-left SeatSnap Logo */}
        <div className="logo-container">
          <div className="logo-icon">SS</div>
          <span className="logo-text">
            seat<span>snap</span>
          </span>
        </div>

        {/* Horizontal Locations with Radio Buttons */}
        <div className="locations-wrapper">
          <div className="radio-group-horizontal">
            {locations.map((loc) => (
              <label
                key={loc}
                className={`location-radio-label ${
                  selectedLocation === loc ? 'active-loc' : ''
                }`}
              >
                <input
                  type="radio"
                  name="nextpage-location"
                  value={loc}
                  checked={selectedLocation === loc}
                  onChange={() => setSelectedLocation(loc)}
                  className="orange-radio"
                />
                <span className="loc-name">{loc}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Back Button */}
        {onBack && (
          <button type="button" className="btn-back" onClick={onBack}>
            ← Back
          </button>
        )}
      </header>

      {/* 2. MAIN INTERFACE */}
      <main className="nextpage-body">
        {!selectedMovie ? (
          <div className="watch-details-container">
            <h2 className="section-title">No Movie Selected</h2>
            <p style={{ fontSize: '14px', color: '#555555' }}>
              Please go back and click the <strong>Watch</strong> button on any movie to view its details and available languages.
            </p>
          </div>
        ) : (
          <div className="nextpage-content-grid">
            {/* Left Side: Specific Languages for this Selected Movie */}
            <section className="language-container">
              <h2 className="section-title">Languages</h2>
              <p className="section-subtitle">Available languages for this movie</p>

              {availableLanguages.length > 0 ? (
                <div className="languages-vertical-list">
                  {availableLanguages.map((lang) => {
                    const isSelected = selectedLanguages.includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        className={`lang-btn ${isSelected ? 'selected' : ''}`}
                        onClick={() => toggleLanguage(lang)}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p style={{ fontSize: '13px', color: '#666666' }}>
                  No specific languages listed for this movie.
                </p>
              )}

              {selectedLanguages.length > 0 && (
                <div className="selected-summary">
                  Selected: <strong>{selectedLanguages.join(', ')}</strong>
                </div>
              )}
            </section>

            {/* Right Area: Selected Movie's Own Details & Booking Button */}
            <section className="watch-details-container">
              <h2 className="section-title">
                {selectedMovie.isStream
                  ? 'Stream & Movie Details'
                  : selectedMovie.isEvent
                    ? 'Event & Booking Details'
                    : selectedMovie.isPlays
                      ? 'Plays / Song Details'
                      : selectedMovie.isSports
                        ? 'Sports & Match Details'
                        : 'Movie & Booking Details'}
              </h2>

              <div className="movie-preview-card">
                {selectedMovie.imageUrl && (
                  <img
                    src={selectedMovie.imageUrl}
                    alt={movieTitle}
                    referrerPolicy="no-referrer"
                    className="movie-preview-img"
                  />
                )}
                <div className="movie-preview-info">
                  <h3>{movieTitle}</h3>
                  {movieStatus && <p className="movie-status">{movieStatus}</p>}
                  {movieCastText && (
                    <p style={{ fontSize: '13px', color: '#555555', marginTop: '6px' }}>
                      {movieCastText}
                    </p>
                  )}
                  {movieMetaLine && (
                    <p style={{ fontSize: '13px', color: '#666666', marginTop: '4px' }}>
                      {movieMetaLine}
                    </p>
                  )}
                  {selectedMovie.description && (
                    <p style={{ fontSize: '13px', color: '#444444', marginTop: '8px', lineHeight: '1.4' }}>
                      {selectedMovie.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="watch-input-box">
                <p style={{ fontSize: '14px', color: '#444444', lineHeight: '1.5' }}>
                  Click the <strong>Watch & Book Tickets</strong> button below to open the ticket booking interface with showtimes, theater halls, and seat selection for <strong>{movieTitle}</strong>.
                </p>

                <div className="action-buttons-row">
                  <button
                    type="button"
                    className="btn-open-watch"
                    onClick={handleWatchButtonClick}
                  >
                    Watch & Book Tickets →
                  </button>
                </div>

                {selectedMovie.watchUrl && (
                  <div className="current-link-preview">
                    Watch / Movie URL:{' '}
                    <a href={selectedMovie.watchUrl} target="_blank" rel="noopener noreferrer">
                      {selectedMovie.watchUrl}
                    </a>
                  </div>
                )}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default NextPage;
