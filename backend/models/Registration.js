const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  location: { type: String, required: true },
  dailyEarnings: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Registration', registrationSchema);
