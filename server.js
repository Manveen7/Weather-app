// Load environment variables FIRST, before any other imports
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

// Try to load .env from multiple possible locations
const possiblePaths = [
  path.join(__dirname, '.env'),           // Same directory as server.js
  path.join(process.cwd(), '.env'),       // Current working directory
  '.env'                                   // Relative to cwd
];

let envLoaded = false;
for (const envPath of possiblePaths) {
  if (fs.existsSync(envPath)) {
    console.log(`📁 Found .env file at: ${envPath}`);
    const result = dotenv.config({ path: envPath });
    if (!result.error) {
      envLoaded = true;
      console.log('✅ Successfully loaded .env file');
      break;
    } else {
      console.error(`❌ Error loading .env from ${envPath}:`, result.error);
    }
  }
}

if (!envLoaded) {
  console.warn('⚠️  No .env file found. Trying default dotenv.config()...');
  dotenv.config(); // Try default behavior
}

// Now import other modules
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const weatherRoutes = require('./routes/weather');
const historyRoutes = require('./routes/history');

// Debug: Verify environment variables are loaded
console.log('\n=== Environment Configuration ===');
console.log('PORT:', process.env.PORT || '5000 (default)');
console.log('API Key loaded:', process.env.OPENWEATHER_API_KEY ? `✅ Yes (${process.env.OPENWEATHER_API_KEY.substring(0, 8)}...)` : '❌ No');
if (process.env.OPENWEATHER_API_KEY) {
  console.log('API Key length:', process.env.OPENWEATHER_API_KEY.length, 'characters');
}
console.log('MongoDB URI:', process.env.MONGODB_URI ? '✅ Set' : '❌ Not set');
console.log('===================================\n');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  credentials: false, // Disable credentials to reduce header size
  maxAge: 86400
}));

// Increase payload and header size limits
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Middleware to log request headers for debugging (remove in production)
app.use((req, res, next) => {
  const headerSize = JSON.stringify(req.headers).length;
  if (headerSize > 8000) {
    console.warn(`⚠️  Large request headers detected: ${headerSize} bytes`);
    console.warn('Headers:', Object.keys(req.headers));
  }
  next();
});

// MongoDB Connection (optional - app works without MongoDB, just won't save history)
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/weather-app', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => {
  console.warn('MongoDB connection warning:', err.message);
  console.warn('App will continue without MongoDB. Search history will not be saved.');
});

// Routes
app.use('/api/weather', weatherRoutes);
app.use('/api/history', historyRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Weather App API is running',
    port: PORT,
    apiKeyConfigured: !!process.env.OPENWEATHER_API_KEY,
    mongoUriConfigured: !!process.env.MONGODB_URI
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!', 
    message: err.message 
  });
});

// Create HTTP server with increased header limits
const http = require('http');
const server = http.createServer(app);

// Increase header size limits to prevent 431 errors
server.maxHeadersCount = 2000;
if (server.maxHeadersSize) {
  server.maxHeadersSize = 16384; // 16KB default, increase if needed
}

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

