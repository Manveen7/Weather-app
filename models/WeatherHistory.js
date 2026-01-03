const mongoose = require('mongoose');

const weatherHistorySchema = new mongoose.Schema({
  location: {
    type: String,
    required: true,
    trim: true
  },
  country: {
    type: String,
    required: true
  },
  temperature: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  searchedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: false
});

// Index for faster queries
weatherHistorySchema.index({ searchedAt: -1 });

module.exports = mongoose.model('WeatherHistory', weatherHistorySchema);

