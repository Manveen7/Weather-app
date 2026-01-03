// Weather App - Main JavaScript File
// This is a standalone version. For the full MERN stack app, see the client/ directory.

const API_BASE_URL = 'http://localhost:5001/api';

// DOM Elements
const weatherForm = document.getElementById('weatherForm');
const locationInput = document.getElementById('locationInput');
const submitBtn = document.getElementById('submitBtn');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const weatherDisplay = document.getElementById('weatherDisplay');

// Weather display elements
const locationName = document.getElementById('locationName');
const weatherIcon = document.getElementById('weatherIcon');
const mainTemperature = document.getElementById('mainTemperature');
const feelsLike = document.getElementById('feelsLike');
const weatherDescription = document.getElementById('weatherDescription');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const visibility = document.getElementById('visibility');
const visibilityItem = document.getElementById('visibilityItem');

// Form submission handler
weatherForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const location = locationInput.value.trim();
    
    if (!location) {
        showError('Please enter a valid city or location name');
        return;
    }

    await fetchWeather(location);
});

// Fetch weather data from API
async function fetchWeather(location) {
    // Hide previous results and errors
    hideError();
    hideWeather();
    showLoading();

    try {
        const response = await fetch(`${API_BASE_URL}/weather`, {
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

        displayWeather(data);
    } catch (error) {
        console.error('Error fetching weather:', error);
        showError(error.message || 'An error occurred while fetching weather data. Please try again.');
    } finally {
        hideLoading();
    }
}

// Display weather data
function displayWeather(data) {
    locationName.textContent = `${data.location}, ${data.country}`;
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.icon}@2x.png`;
    weatherIcon.alt = data.description;
    
    mainTemperature.textContent = `${data.temperature}°C`;
    feelsLike.textContent = `Feels like ${data.feelsLike}°C`;
    weatherDescription.textContent = capitalizeFirst(data.description);
    
    humidity.textContent = `${data.humidity}%`;
    windSpeed.textContent = `${data.windSpeed} m/s`;
    pressure.textContent = `${data.pressure} hPa`;
    
    if (data.visibility) {
        visibility.textContent = `${data.visibility} km`;
        visibilityItem.style.display = 'flex';
    } else {
        visibilityItem.style.display = 'none';
    }

    weatherDisplay.style.display = 'block';
}

// Show loading spinner
function showLoading() {
    loadingSpinner.style.display = 'flex';
    submitBtn.disabled = true;
    submitBtn.textContent = 'Loading...';
}

// Hide loading spinner
function hideLoading() {
    loadingSpinner.style.display = 'none';
    submitBtn.disabled = false;
    submitBtn.textContent = 'Get Weather';
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}

// Hide error message
function hideError() {
    errorMessage.style.display = 'none';
}

// Hide weather display
function hideWeather() {
    weatherDisplay.style.display = 'none';
}

// Capitalize first letter
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    console.log('Weather App initialized');
    
    // Check if API is available
    fetch(`${API_BASE_URL}/health`)
        .then(response => response.json())
        .then(data => {
            console.log('API Status:', data);
        })
        .catch(error => {
            console.warn('API not available. Make sure the backend server is running on port 5001');
        });
});

