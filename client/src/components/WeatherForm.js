import React, { useState } from 'react';
import './WeatherForm.css';

const WeatherForm = ({ onSubmit, loading }) => {
  const [location, setLocation] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (location.trim() && !loading) {
      onSubmit(location.trim());
      setLocation('');
    }
  };

  return (
    <form className="weather-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          className="location-input"
          placeholder="Enter city or location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          disabled={loading}
          required
        />
      </div>
      <button 
        type="submit" 
        className="submit-button"
        disabled={loading || !location.trim()}
      >
        {loading ? 'Loading...' : 'Get Weather'}
      </button>
    </form>
  );
};

export default WeatherForm;

