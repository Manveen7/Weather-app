import React, { useState } from 'react';
import './App.css';
import WeatherForm from './components/WeatherForm';
import WeatherDisplay from './components/WeatherDisplay';
import ErrorMessage from './components/ErrorMessage';
import LoadingSpinner from './components/LoadingSpinner';
import SearchHistory from './components/SearchHistory';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  const fetchWeather = async (location) => {
    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const response = await fetch('/api/weather', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ location }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || 'Failed to fetch weather data');
      }

      setWeatherData(data);
      // Refresh history after successful search
      fetchHistory();
    } catch (err) {
      setError(err.message || 'An error occurred while fetching weather data');
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await fetch('/api/history');
      if (response.ok) {
        const data = await response.json();
        setHistory(data);
      }
    } catch (err) {
      console.error('Failed to fetch history:', err);
    }
  };

  React.useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h1>🌤️ Weather App</h1>
          <p>Get current weather conditions for any location</p>
        </header>

        <WeatherForm onSubmit={fetchWeather} loading={loading} />

        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

        {weatherData && <WeatherDisplay data={weatherData} />}

        {history.length > 0 && (
          <SearchHistory 
            history={history} 
            onSelectLocation={(location) => fetchWeather(location)}
          />
        )}
      </div>
    </div>
  );
}

export default App;

