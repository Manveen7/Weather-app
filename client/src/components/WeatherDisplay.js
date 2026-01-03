import React from 'react';
import './WeatherDisplay.css';

const WeatherDisplay = ({ data }) => {
  const getWeatherIconUrl = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const capitalizeFirst = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <div className="weather-display">
      <div className="weather-header">
        <h2 className="location-name">
          {data.location}, {data.country}
        </h2>
        <div className="weather-icon-container">
          <img
            src={getWeatherIconUrl(data.icon)}
            alt={data.description}
            className="weather-icon"
          />
        </div>
      </div>

      <div className="temperature-section">
        <div className="main-temperature">
          {data.temperature}°C
        </div>
        <div className="feels-like">
          Feels like {data.feelsLike}°C
        </div>
      </div>

      <div className="weather-description">
        {capitalizeFirst(data.description)}
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{data.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{data.windSpeed} m/s</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Pressure</span>
          <span className="detail-value">{data.pressure} hPa</span>
        </div>
        {data.visibility && (
          <div className="detail-item">
            <span className="detail-label">Visibility</span>
            <span className="detail-value">{data.visibility} km</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherDisplay;

