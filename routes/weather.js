const express = require('express');
const router = express.Router();
const axios = require('axios');
const WeatherHistory = require('../models/WeatherHistory');

// Note: dotenv should be loaded in server.js, but ensure it's available here too
// Environment variables should already be loaded by the time routes are imported

// Get weather data for a location
router.post('/', async (req, res) => {
  try {
    const { location } = req.body;

    console.log('Weather request received for location:', location);
    console.log('API Key check:', process.env.OPENWEATHER_API_KEY ? `Present (${process.env.OPENWEATHER_API_KEY.substring(0, 8)}...)` : 'Missing');
    console.log('Full API Key:', process.env.OPENWEATHER_API_KEY || 'NOT FOUND');

    if (!location || location.trim() === '') {
      return res.status(400).json({ 
        error: 'Location is required',
        message: 'Please enter a valid city or location name'
      });
    }

    const API_KEY = process.env.OPENWEATHER_API_KEY;
    
    if (!API_KEY || API_KEY === 'your_api_key_here') {
      console.error('API key is missing or not configured');
      return res.status(500).json({ 
        error: 'API key not configured',
        message: 'Weather API key is missing. Please configure OPENWEATHER_API_KEY in .env file'
      });
    }

    // Fetch weather data from OpenWeatherMap API
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&units=metric&appid=${API_KEY}`;
    
    const response = await axios.get(weatherUrl);
    const weatherData = response.data;

    // Format the response
    const formattedData = {
      location: weatherData.name,
      country: weatherData.sys.country,
      temperature: Math.round(weatherData.main.temp),
      feelsLike: Math.round(weatherData.main.feels_like),
      description: weatherData.weather[0].description,
      main: weatherData.weather[0].main,
      icon: weatherData.weather[0].icon,
      humidity: weatherData.main.humidity,
      windSpeed: weatherData.wind.speed,
      pressure: weatherData.main.pressure,
      visibility: weatherData.visibility ? (weatherData.visibility / 1000).toFixed(1) : null,
    };

    // Save to history (optional - don't fail if MongoDB is not connected)
    try {
      if (WeatherHistory && WeatherHistory.create) {
        await WeatherHistory.create({
          location: weatherData.name,
          country: weatherData.sys.country,
          temperature: formattedData.temperature,
          description: formattedData.description,
          searchedAt: new Date()
        });
        console.log('Weather data saved to history');
      }
    } catch (historyError) {
      // Don't fail the request if history save fails
      console.warn('Warning: Could not save to history (MongoDB may not be connected):', historyError.message);
    }

    res.json(formattedData);
  } catch (error) {
    console.error('Weather API Error Details:');
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
    
    if (error.response?.status === 404) {
      return res.status(404).json({ 
        error: 'Location not found',
        message: `Could not find weather data for "${req.body.location}". Please check the spelling and try again.`
      });
    }
    
    if (error.response?.status === 401) {
      return res.status(401).json({ 
        error: 'Invalid API key',
        message: 'The weather API key is invalid. Please check your configuration.'
      });
    }

    // Return detailed error for debugging
    res.status(500).json({ 
      error: 'Failed to fetch weather data',
      message: error.response?.data?.message || error.message || 'An error occurred while fetching weather data. Please try again later.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;

