# Quick Setup Guide

## Step 1: Install Dependencies

### Backend
```bash
npm install
```

### Frontend
```bash
cd client
npm install
cd ..
```

## Step 2: Configure Environment Variables

Create a `.env` file in the root directory with the following content:

```
MONGODB_URI=mongodb://localhost:27017/weather-app
OPENWEATHER_API_KEY=your_api_key_here
PORT=5000
```

**Important:** Replace `your_api_key_here` with your actual OpenWeatherMap API key.

### How to Get OpenWeatherMap API Key:
1. Go to https://openweathermap.org/api
2. Click "Sign Up" to create a free account
3. After signing up, go to API keys section
4. Copy your API key and paste it in the `.env` file

## Step 3: Start MongoDB

### Option A: Local MongoDB
Make sure MongoDB is installed and running on your system.

### Option B: MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get your connection string
4. Replace `MONGODB_URI` in `.env` with your Atlas connection string

## Step 4: Run the Application

### Terminal 1 - Start Backend Server
```bash
npm run dev
```
Server will run on http://localhost:5000

### Terminal 2 - Start React Frontend
```bash
cd client
npm start
```
Frontend will open automatically at http://localhost:3000

## Testing the App

1. Open http://localhost:3000 in your browser
2. Enter a city name (e.g., "London", "New York", "Tokyo")
3. Click "Get Weather"
4. View the weather information displayed

## Troubleshooting

- **MongoDB connection error**: Ensure MongoDB is running or check your connection string
- **API key error**: Verify your OpenWeatherMap API key is correct
- **Port already in use**: Change the PORT in `.env` file
- **Module not found**: Run `npm install` in both root and client directories

