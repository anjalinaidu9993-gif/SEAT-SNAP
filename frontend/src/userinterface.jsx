import React, { useState, useEffect } from 'react';
import './userinterface.css';

// Backend API URL (Express + MongoDB server on port 5500)
const API_URL = 'http://localhost:5500/api/user';

const UserInterface = () => {
  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: ''
  });

  // UI & Network States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [statusType, setStatusType] = useState(''); // 'success' | 'error'
  const [dbConnected, setDbConnected] = useState(false);
  const [storedUsers, setStoredUsers] = useState([]);
  const [showRecords, setShowRecords] = useState(true);

  // Fetch stored users on component load
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API_URL}/getUser`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      if (response.ok) {
        const result = await response.json();
        setStoredUsers(result.data || []);
        setDbConnected(true);
      }
    } catch (err) {
      console.warn('Backend server on port 5500 not reachable:', err);
      setDbConnected(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage(null);

    // Validation
    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim() || !formData.phoneNumber.trim()) {
      setStatusType('error');
      setStatusMessage('Please fill in all details before logging in.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Send user details to the MongoDB backend API
      const response = await fetch(`${API_URL}/createUser`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          phoneNumber: formData.phoneNumber.trim(),
          // Backwards compatibility with previous schema
          name: `${formData.firstName.trim()} ${formData.lastName.trim()}`
        })
      });

      const result = await response.json();

      if (response.ok) {
        setStatusType('success');
        setStatusMessage('Success! Details have been stored into the database.');
        
        // Clear input form
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phoneNumber: ''
        });

        // Refresh database user records
        fetchUsers();
      } else {
        setStatusType('error');
        setStatusMessage(result.mssg || 'Failed to save details to database.');
      }
    } catch (err) {
      console.error('Database connection error:', err);
      setStatusType('error');
      setStatusMessage('Error connecting to backend database. Ensure your backend server is running on port 5500.');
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
          <span>{dbConnected ? 'Database Connected (MongoDB)' : 'Backend API: Port 5500'}</span>
        </div>
        <h1 className="ui-title">User Login</h1>
        <p className="ui-subtitle">Enter your details to log in and store them into the database</p>
      </header>

      {/* Login Card */}
      <div className="login-card">
        <form className="login-form" onSubmit={handleSubmit}>
          {/* First & Last Name */}
          <div className="input-row">
            <div className="form-group">
              <label htmlFor="firstName" className="form-label">
                First Name
              </label>
              <input
                id="firstName"
                type="text"
                name="firstName"
                className="form-input"
                placeholder="John"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="lastName" className="form-label">
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                name="lastName"
                className="form-input"
                placeholder="Doe"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              className="form-input"
              placeholder="johndoe@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone Number */}
          <div className="form-group">
            <label htmlFor="phoneNumber" className="form-label">
              Phone Number
            </label>
            <input
              id="phoneNumber"
              type="tel"
              name="phoneNumber"
              className="form-input"
              placeholder="+1 (555) 019-2834"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
            />
          </div>

          {/* Log In Button */}
          <button
            type="submit"
            className="btn-login"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Storing to Database...' : 'LOG IN'}
          </button>
        </form>

        {/* Live Status Message */}
        {statusMessage && (
          <div className={`alert-box ${statusType}`}>
            {statusMessage}
          </div>
        )}
      </div>

      {/* Database Stored Records Section */}
      <section className="db-section">
        <div className="db-section-header">
          <h2 className="db-section-title">
            Stored Database Records ({storedUsers.length})
          </h2>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={fetchUsers}
            >
              Refresh DB
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setShowRecords(!showRecords)}
            >
              {showRecords ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        {showRecords && (
          <div className="table-wrapper">
            <table className="db-table">
              <thead>
                <tr>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Email</th>
                  <th>Phone Number</th>
                  <th>Created At</th>
                </tr>
              </thead>
              <tbody>
                {storedUsers.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-state">
                      No records stored in the database yet. Submit the form above to add your first user!
                    </td>
                  </tr>
                ) : (
                  storedUsers.map((user, idx) => (
                    <tr key={user._id || idx}>
                      <td>{user.firstName || user.name?.split(' ')[0] || '-'}</td>
                      <td>{user.lastName || user.name?.split(' ').slice(1).join(' ') || '-'}</td>
                      <td>{user.email}</td>
                      <td>{user.phoneNumber || '-'}</td>
                      <td>{user.createdAt ? new Date(user.createdAt).toLocaleString() : 'Just now'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default UserInterface;
