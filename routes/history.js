const express = require('express');
const router = express.Router();
const WeatherHistory = require('../models/WeatherHistory');

// Get search history
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const history = await WeatherHistory.find()
      .sort({ searchedAt: -1 })
      .limit(limit)
      .select('-__v');
    
    res.json(history);
  } catch (error) {
    console.error('History fetch error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch history',
      message: 'An error occurred while fetching search history.'
    });
  }
});

// Clear search history
router.delete('/', async (req, res) => {
  try {
    await WeatherHistory.deleteMany({});
    res.json({ message: 'History cleared successfully' });
  } catch (error) {
    console.error('History clear error:', error);
    res.status(500).json({ 
      error: 'Failed to clear history',
      message: 'An error occurred while clearing search history.'
    });
  }
});

module.exports = router;

