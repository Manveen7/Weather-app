# Environment Variables Setup

## Create .env File

Create a `.env` file in the root directory of the project with the following content:

```env
MONGODB_URI=mongodb://localhost:27017/weather-app
OPENWEATHER_API_KEY=your_api_key_here
PORT=5000
```

## Step-by-Step Configuration

### 1. MongoDB URI

**Option A: Local MongoDB**
```
MONGODB_URI=mongodb://localhost:27017/weather-app
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new cluster (free tier available)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database password
7. Replace `<dbname>` with `weather-app` or your preferred database name
8. Example: `MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/weather-app?retryWrites=true&w=majority`

### 2. OpenWeatherMap API Key

1. Visit https://openweathermap.org/api
2. Click "Sign Up" to create a free account
3. After signing up, navigate to the "API keys" section
4. Copy your API key
5. Replace `your_api_key_here` in the `.env` file with your actual API key

**Note:** The free tier allows 60 calls per minute and 1,000,000 calls per month.

### 3. Port (Optional)

The default port is 5000. You can change it if needed:
```
PORT=5000
```

## Example .env File

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/weather-app

# OpenWeatherMap API Key
OPENWEATHER_API_KEY=abc123def456ghi789jkl012mno345pq

# Server Port
PORT=5000
```

## Security Notes

- **Never commit your `.env` file to version control**
- The `.env` file is already included in `.gitignore`
- Keep your API keys secure and private
- If deploying, use environment variables provided by your hosting platform

## Verification

After creating the `.env` file, verify it's working:

1. Start the server: `npm run dev`
2. Check the console for "MongoDB connected successfully"
3. If you see connection errors, verify your MongoDB URI
4. Test the API by making a weather request

