# Weather App - Setup Checklist

Use this checklist to ensure everything is set up correctly.

## ✅ Pre-Installation Checklist

- [ ] Node.js installed (v14 or higher)
- [ ] npm installed
- [ ] MongoDB installed OR MongoDB Atlas account created

## ✅ Installation Steps

- [ ] Run `npm install` in root directory
- [ ] Run `npm install` in `client` directory
- [ ] OR use `npm run install-all` to install both

## ✅ Configuration Steps

- [ ] Created `.env` file in root directory
- [ ] Added `MONGODB_URI` to `.env`
- [ ] Got OpenWeatherMap API key from https://openweathermap.org/api
- [ ] Added `OPENWEATHER_API_KEY` to `.env`
- [ ] Added `PORT=5000` to `.env` (optional)

## ✅ MongoDB Setup

- [ ] MongoDB is running locally (if using local MongoDB)
- [ ] OR MongoDB Atlas connection string is configured
- [ ] Tested MongoDB connection

## ✅ Running the Application

- [ ] Backend server started (`npm run dev`)
- [ ] Frontend started (`npm run client` or `cd client && npm start`)
- [ ] Browser opened to http://localhost:3000
- [ ] Backend accessible at http://localhost:5000

## ✅ Testing the Application

- [ ] Entered a city name (e.g., "London")
- [ ] Clicked "Get Weather" button
- [ ] Weather data displayed correctly
- [ ] Weather icon displayed
- [ ] Temperature shown in Celsius
- [ ] Additional details visible (humidity, wind speed, etc.)
- [ ] Search history appears after first search
- [ ] Error message appears for invalid location
- [ ] App works on mobile/tablet (responsive design)

## ✅ Troubleshooting (if needed)

- [ ] Checked MongoDB connection logs
- [ ] Verified API key is correct
- [ ] Checked console for errors
- [ ] Verified ports 3000 and 5000 are available
- [ ] Checked `.env` file format
- [ ] Verified all dependencies installed

## 🎉 Success!

If all items are checked, your Weather App is ready to use!

---

**Need Help?**
- Check README.md for detailed documentation
- Check SETUP.md for quick setup guide
- Check ENV_SETUP.md for environment configuration
- Check PROJECT_SUMMARY.md for project overview

