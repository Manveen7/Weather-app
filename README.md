# Weather App - MERN Stack

A full-stack weather application built with MongoDB, Express, React, and Node.js that allows users to search for current weather conditions for any location worldwide.

## Features

- 🌍 **Location Search**: Enter any city or location name to get current weather data
- 🌡️ **Weather Details**: Display temperature, weather description, humidity, wind speed, pressure, and visibility
- 🎨 **Weather Icons**: Visual representation of current weather conditions
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 📜 **Search History**: View and reuse recent searches stored in MongoDB
- ⚠️ **Error Handling**: User-friendly error messages for invalid locations or API issues
- 🎯 **Modern UI**: Beautiful gradient design with smooth animations

## Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database for storing search history
- **Mongoose** - MongoDB object modeling
- **Axios** - HTTP client for API requests
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React** - UI library
- **CSS3** - Styling with modern features
- **Axios** - HTTP client

### API
- **OpenWeatherMap API** - Weather data provider

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local installation or MongoDB Atlas account)
- OpenWeatherMap API key ([Get it here](https://openweathermap.org/api))

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd "Weather App"
```

### 2. Install All Dependencies
```bash
# Install both backend and frontend dependencies
npm run install-all

# Or install separately:
npm install              # Backend dependencies
cd client && npm install && cd ..  # Frontend dependencies
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/weather-app
OPENWEATHER_API_KEY=your_openweather_api_key_here
PORT=5001
```

**Note:** The default port is 5000, but you can change it to any available port (e.g., 5001).

**Getting an OpenWeatherMap API Key:**
1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to API keys section
4. Copy your API key and paste it in the `.env` file

**MongoDB Setup:**
- **Local MongoDB**: Make sure MongoDB is running locally, or
- **MongoDB Atlas**: Use your MongoDB Atlas connection string in `MONGODB_URI`

## Running the Application

### Development Mode

1. **Start the Backend Server** (from root directory):
```bash
npm run dev
```
The server will run on `http://localhost:5001` (or the port specified in `.env`)

2. **Start the React Frontend** (in a new terminal):
```bash
npm run client
```
Or:
```bash
cd client
npm start
```
The frontend will run on `http://localhost:3000` and automatically open in your browser.

**Note:** You need both servers running simultaneously for the app to work properly.

### Production Mode

1. **Build the React App**:
```bash
cd client
npm run build
```

2. **Start the Production Server**:
```bash
npm start
```

## Project Structure

```
Weather App/
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── WeatherForm.js
│   │   │   ├── WeatherDisplay.js
│   │   │   ├── ErrorMessage.js
│   │   │   ├── LoadingSpinner.js
│   │   │   └── SearchHistory.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── models/                # MongoDB models
│   └── WeatherHistory.js
├── routes/                # Express routes
│   ├── weather.js
│   └── history.js
├── server.js              # Express server
├── package.json
├── .env                   # Environment variables (create this file)
├── .gitignore
├── README.md
├── SETUP.md               # Quick setup guide
├── ENV_SETUP.md           # Environment configuration guide
├── CHECKLIST.md           # Setup checklist
└── PROJECT_SUMMARY.md     # Project overview
```

## API Endpoints

### POST `/api/weather`
Get weather data for a location.

**Request Body:**
```json
{
  "location": "London"
}
```

**Response:**
```json
{
  "location": "London",
  "country": "GB",
  "temperature": 15,
  "feelsLike": 14,
  "description": "clear sky",
  "main": "Clear",
  "icon": "01d",
  "humidity": 65,
  "windSpeed": 3.5,
  "pressure": 1013,
  "visibility": 10.0
}
```

### GET `/api/history`
Get search history (last 10 searches by default).

**Query Parameters:**
- `limit` (optional): Number of history items to retrieve (default: 10)

**Response:**
```json
[
  {
    "_id": "...",
    "location": "London",
    "country": "GB",
    "temperature": 15,
    "description": "clear sky",
    "searchedAt": "2024-01-01T12:00:00.000Z"
  }
]
```

### DELETE `/api/history`
Clear all search history.

### GET `/api/health`
Health check endpoint to verify server status and configuration.

**Response:**
```json
{
  "status": "OK",
  "message": "Weather App API is running",
  "port": 5001,
  "apiKeyConfigured": true,
  "mongoUriConfigured": true
}
```

## Features Explained

### Weather Display
- Shows current temperature in Celsius
- Displays weather description (e.g., "Clear sky", "Cloudy")
- Weather icon from OpenWeatherMap
- Additional details: humidity, wind speed, pressure, visibility

### Search History
- Automatically saves each search to MongoDB
- Displays recent searches with temperature and description
- Click on any history item to search again

### Error Handling
- Invalid location names
- API key issues
- Network errors
- Server errors

### Responsive Design
- Mobile-first approach
- Adapts to different screen sizes
- Touch-friendly interface

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally, or
- Check your MongoDB Atlas connection string
- Verify network connectivity
- **Note:** The app will work without MongoDB, but search history won't be saved

### API Key Issues
- Ensure your OpenWeatherMap API key is valid
- Check if you've exceeded the free tier rate limit (60 calls/minute, 1M calls/month)
- Verify the API key is correctly set in `.env` file
- Restart the server after updating `.env` file
- Check server console for "API Key loaded: ✅ Yes" message

### Port Already in Use
- Change the `PORT` in `.env` file
- Or stop the process using the port
- Update the `proxy` in `client/package.json` to match your backend port

### 431 Error (Request Header Fields Too Large)
- Clear browser cache and cookies
- Try using Incognito/Private mode
- The server is configured to handle larger headers automatically

### Environment Variables Not Loading
- Ensure `.env` file is in the root directory (same level as `server.js`)
- Check that there are no spaces around `=` in `.env` file
- Restart the server after creating/updating `.env` file
- Verify file encoding is UTF-8

## License

This project is open source and available for educational purposes.

## Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for providing the weather API
- React team for the amazing framework
- Express.js for the robust backend framework

## Future Enhancements

- [ ] 5-day weather forecast
- [ ] Weather maps integration
- [ ] User authentication
- [ ] Favorite locations
- [ ] Weather alerts
- [ ] Dark mode toggle
- [ ] Unit conversion (Celsius/Fahrenheit)

