import React, { useState } from 'react';
import './createuser.css';

const API_URL = 'http://localhost:5500/api/user';

const CreateUser = ({ onLoginSuccess, onNavigateToDisplay }) => {
  // Mode: 'signup' (First time user account creation) or 'signin' (Returning user login)
  const [authMode, setAuthMode] = useState('signup');

  // Form Fields
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [statusType, setStatusType] = useState(''); // 'success' | 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage(null);

    // 1. Password Verification Check for Sign Up
    if (authMode === 'signup') {
      if (
        !formData.firstName.trim() ||
        !formData.lastName.trim() ||
        !formData.email.trim() ||
        !formData.phoneNumber.trim() ||
        !formData.password
      ) {
        setStatusType('error');
        setStatusMessage('Please fill in all details before continuing.');
        return;
      }

      if (formData.password.length < 6) {
        setStatusType('error');
        setStatusMessage('Password must be at least 6 characters long.');
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setStatusType('error');
        setStatusMessage('Passwords do not match! Please verify your password.');
        return;
      }
    } else {
      // Sign In validation
      if (!formData.email.trim() || !formData.password) {
        setStatusType('error');
        setStatusMessage('Please enter both your email and password.');
        return;
      }
    }

    setIsSubmitting(true);

    try {
      const endpoint = authMode === 'signup' ? `${API_URL}/signup` : `${API_URL}/signin`;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Store JWT token & user profile space in browser localStorage
        localStorage.setItem('seatsnap_token', result.token);
        localStorage.setItem('seatsnap_user', JSON.stringify(result.user));

        setStatusType('success');
        setStatusMessage(
          authMode === 'signup'
            ? 'Account created & verified in MongoDB! Redirecting to SeatSnap...'
            : 'Password verified! Sign In successful. Redirecting...'
        );

        setTimeout(() => {
          if (onLoginSuccess) {
            onLoginSuccess(result.user);
          } else if (onNavigateToDisplay) {
            onNavigateToDisplay();
          }
        }, 600);
      } else {
        setStatusType('error');
        setStatusMessage(result.message || 'Operation failed. Please try again.');
      }
    } catch (err) {
      console.error('Database connection error:', err);
      setStatusType('error');
      setStatusMessage('Unable to connect to MongoDB server. Please ensure backend is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="ui-container">
      {/* Header */}
      <header className="ui-header">
        <div className="db-status-badge">
          <span className="status-dot"></span>
          <span>MongoDB Persistent Database • SeatSnap</span>
        </div>
        <h1 className="ui-title">
          {authMode === 'signup' ? 'Create User Account' : 'Welcome Back — Sign In'}
        </h1>
        <p className="ui-subtitle">
          {authMode === 'signup'
            ? 'Enter your account details and password to register'
            : 'Enter your email and verified password to access your profile, likes & history'}
        </p>

        {/* Toggle between Sign Up and Sign In */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '16px' }}>
          <button
            type="button"
            onClick={() => { setAuthMode('signup'); setStatusMessage(null); }}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              border: authMode === 'signup' ? '2px solid #ff5722' : '1px solid #555',
              backgroundColor: authMode === 'signup' ? '#ff5722' : 'transparent',
              color: '#ffffff',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            Create Account (Sign Up)
          </button>
          <button
            type="button"
            onClick={() => { setAuthMode('signin'); setStatusMessage(null); }}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              border: authMode === 'signin' ? '2px solid #ff5722' : '1px solid #555',
              backgroundColor: authMode === 'signin' ? '#ff5722' : 'transparent',
              color: '#ffffff',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            Sign In
          </button>
        </div>
      </header>

      {/* Login / Registration Card */}
      <div className="login-card">
        <form className="login-form" onSubmit={handleSubmit}>
          {authMode === 'signup' && (
            <div className="input-row">
              <div className="form-group">
                <label htmlFor="firstName" className="form-label">First Name</label>
                <input
                  id="firstName"
                  type="text"
                  name="firstName"
                  className="form-input"
                  placeholder="Sarah"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="lastName" className="form-label">Last Name</label>
                <input
                  id="lastName"
                  type="text"
                  name="lastName"
                  className="form-input"
                  placeholder="Connor"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          )}

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              className="form-input"
              placeholder="sarah@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone Number (Sign up only) */}
          {authMode === 'signup' && (
            <div className="form-group">
              <label htmlFor="phoneNumber" className="form-label">Phone Number</label>
              <input
                id="confirmPassword"
                type="tel"
                name="phoneNumber"
                className="form-input"
                placeholder="+91 9876543210"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
              />
            </div>
          )}

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              className="form-input"
              placeholder="•••••••• (Min 6 characters)"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password Verification Check (Sign up only) */}
          {authMode === 'signup' && (
            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">
                Confirm Password (Verification)
              </label>
              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                className="form-input"
                placeholder="Re-enter password to verify"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          )}

          {/* Submit Button */}
          <button type="submit" className="btn-login" disabled={isSubmitting}>
            {isSubmitting
              ? 'Verifying & Saving...'
              : authMode === 'signup'
              ? 'CREATE ACCOUNT & VERIFY'
              : 'SIGN IN'}
          </button>
        </form>

        {/* Live Status Message */}
        {statusMessage && (
          <div className={`alert-box ${statusType}`}>
            {statusMessage}
          </div>
        )}

        {/* Quick Skip Link */}
        <div style={{ textAlign: 'center', marginTop: '18px' }}>
          <button
            type="button"
            onClick={onNavigateToDisplay}
            style={{
              background: 'none',
              border: 'none',
              color: '#aaaaaa',
              textDecoration: 'underline',
              cursor: 'pointer',
              fontSize: '0.85rem'
            }}
          >
            Skip to SeatSnap Movies Page →
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateUser;
