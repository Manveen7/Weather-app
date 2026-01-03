import React from 'react';
import './SearchHistory.css';

const SearchHistory = ({ history, onSelectLocation }) => {
  if (!history || history.length === 0) {
    return null;
  }

  return (
    <div className="search-history">
      <h3 className="history-title">Recent Searches</h3>
      <div className="history-list">
        {history.map((item, index) => (
          <button
            key={index}
            className="history-item"
            onClick={() => onSelectLocation(item.location)}
            title={`Click to search ${item.location} again`}
          >
            <div className="history-location">
              {item.location}, {item.country}
            </div>
            <div className="history-details">
              <span className="history-temp">{item.temperature}°C</span>
              <span className="history-desc">{item.description}</span>
            </div>
            <div className="history-date">
              {new Date(item.searchedAt).toLocaleDateString()}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchHistory;

