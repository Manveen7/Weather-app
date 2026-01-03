#!/bin/bash

echo "Installing Weather App Dependencies..."
echo ""

echo "Installing backend dependencies..."
npm install

echo ""
echo "Installing frontend dependencies..."
cd client
npm install
cd ..

echo ""
echo "========================================"
echo "Installation Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Create a .env file in the root directory"
echo "2. Add your OpenWeatherMap API key"
echo "3. Start MongoDB"
echo "4. Run: npm run dev (for backend)"
echo "5. Run: npm run client (for frontend)"
echo ""

