import React, { useState } from 'react';

import CreateUser from './createuser';
import DisplayUser from './displayuser';
import Stream from './Stream';
import Event from './Event';
import Plays from './Plays';
import Sports from './Sports';
import NextPage from './nextpage';
import BookingPage from './bookingpage';
import './App.css';

const App = () => {
  // Page states: 'landing' | 'createuser' | 'displayuser' | 'Stream' | 'Event' | 'Plays' | 'Sports' | 'nextpage' | 'booking'
  const [currentPage, setCurrentPage] = useState('createuser');
  const [previousPage, setPreviousPage] = useState('displayuser');
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleLoginClick = () => {
    setCurrentPage('createuser');
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setCurrentPage('displayuser');
  };

  const handleNavigateToDisplay = () => {
    setCurrentPage('displayuser');
  };

  const handleNavigateToStream = () => {
    console.log('Navigating to Stream page...');
    setCurrentPage('Stream');
  };

  const handleNavigateToEvent = () => {
    console.log('Navigating to Event page...');
    setCurrentPage('Event');
  };

  const handleNavigateToPlays = () => {
    console.log('Navigating to Plays page...');
    setCurrentPage('Plays');
  };

  const handleNavigateToSports = () => {
    console.log('Navigating to Sports page...');
    setCurrentPage('Sports');
  };

  const handleNavigateToLogin = () => {
    setCurrentPage('createuser');
  };

  const handleNavigateToNextPage = (movie = null, fromPage = 'displayuser') => {
    setSelectedMovie(movie);
    setPreviousPage(fromPage);
    setCurrentPage('nextpage');
  };

  const handleNavigateToBooking = (movie = null) => {
    if (movie) setSelectedMovie(movie);
    setCurrentPage('booking');
  };

  const handleBackFromNextPage = () => {
    setCurrentPage(previousPage || 'displayuser');
  };

  const handleBackFromBooking = () => {
    setCurrentPage('nextpage');
  };

  const handleBackFromStream = () => {
    setCurrentPage('displayuser');
  };

  const handleBackFromEvent = () => {
    setCurrentPage('displayuser');
  };

  const handleBackFromPlays = () => {
    setCurrentPage('displayuser');
  };

  const handleBackFromSports = () => {
    setCurrentPage('displayuser');
  };

  return (
    <div className="app">
      {/* 1. Landing Page */}
      {currentPage === 'landing' && (
        <LandingPage onLoginClick={handleLoginClick} />
      )}

      {/* 2. Create User / Login Page */}
      {currentPage === 'createuser' && (
        <CreateUser
          onLoginSuccess={handleLoginSuccess}
          onNavigateToDisplay={handleNavigateToDisplay}
          onNavigateToNextPage={handleNavigateToNextPage}
        />
      )}

      {/* 3. Display User / Movies Page */}
      {currentPage === 'displayuser' && (
        <DisplayUser
          currentUser={currentUser}
          onNavigateToLogin={handleNavigateToLogin}
          onNavigateToNextPage={(movie) => handleNavigateToNextPage(movie, 'displayuser')}
          onNavigateToStream={handleNavigateToStream}
          onNavigateToEvent={handleNavigateToEvent}
          onNavigateToPlays={handleNavigateToPlays}
          onNavigateToSports={handleNavigateToSports}
        />
      )}

      {/* 4. Streaming Page (Matches both 'stream' and 'Stream' to avoid any case mismatch) */}
      {(currentPage === 'Stream' || currentPage === 'stream') && (
        <Stream
          currentUser={currentUser}
          onNavigateToLogin={handleNavigateToLogin}
          onNavigateToNextPage={(movie) => handleNavigateToNextPage(movie, 'Stream')}
          onNavigateToEvent={handleNavigateToEvent}
          onNavigateToPlays={handleNavigateToPlays}
          onNavigateToSports={handleNavigateToSports}
          onBack={handleBackFromStream}
        />
      )}

      {/* 5. Event Page (Matches both 'event' and 'Event' to avoid any case mismatch) */}
      {(currentPage === 'Event' || currentPage === 'event') && (
        <Event
          currentUser={currentUser}
          onNavigateToLogin={handleNavigateToLogin}
          onNavigateToNextPage={(movie) => handleNavigateToNextPage(movie, 'Event')}
          onNavigateToStream={handleNavigateToStream}
          onNavigateToPlays={handleNavigateToPlays}
          onNavigateToSports={handleNavigateToSports}
          onBack={handleBackFromEvent}
        />
      )}

      {/* 6. Plays / Songs Page (Matches both 'plays' and 'Plays' to avoid any case mismatch) */}
      {(currentPage === 'Plays' || currentPage === 'plays') && (
        <Plays
          currentUser={currentUser}
          onNavigateToLogin={handleNavigateToLogin}
          onNavigateToNextPage={(movie) => handleNavigateToNextPage(movie, 'Plays')}
          onNavigateToStream={handleNavigateToStream}
          onNavigateToEvent={handleNavigateToEvent}
          onNavigateToSports={handleNavigateToSports}
          onBack={handleBackFromPlays}
        />
      )}

      {/* 7. Sports Page (Matches both 'sports' and 'Sports' to avoid any case mismatch) */}
      {(currentPage === 'Sports' || currentPage === 'sports') && (
        <Sports
          currentUser={currentUser}
          onNavigateToLogin={handleNavigateToLogin}
          onNavigateToNextPage={(movie) => handleNavigateToNextPage(movie, 'Sports')}
          onNavigateToStream={handleNavigateToStream}
          onNavigateToEvent={handleNavigateToEvent}
          onNavigateToPlays={handleNavigateToPlays}
          onBack={handleBackFromSports}
        />
      )}

      {/* 8. Next Page (Languages & Details) */}
      {currentPage === 'nextpage' && (
        <NextPage
          selectedMovie={selectedMovie}
          onBack={handleBackFromNextPage}
          onNavigateToBooking={handleNavigateToBooking}
        />
      )}

      {/* 9. Booking Interface */}
      {currentPage === 'booking' && (
        <BookingPage
          selectedMovie={selectedMovie}
          onBack={handleBackFromBooking}
        />
      )}
    </div>
  );
};

export default App;
