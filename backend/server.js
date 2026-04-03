require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Registration = require('./models/Registration');

const app = express();
app.use(cors());
app.use(express.json());

// Fallback in-memory store for demo purposes if MongoDB is not configured
const registrations = [];

if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log("MongoDB connection error:", err));
} else {
  console.log("No MONGO_URI provided. Using in-memory store for demo purposes.");
}

app.post('/api/register', async (req, res) => {
  const { location, dailyEarnings } = req.body;
  if (!location || !dailyEarnings) {
    return res.status(400).json({ error: "Location and Daily Earnings are required" });
  }

  try {
    if (process.env.MONGO_URI && mongoose.connection.readyState === 1) {
      const reg = new Registration({ location, dailyEarnings });
      await reg.save();
      res.status(201).json({ message: "Registration successful", data: reg });
    } else {
      const reg = { _id: Date.now().toString(), location, dailyEarnings, createdAt: new Date() };
      registrations.push(reg);
      res.status(201).json({ message: "Registration successful (in-memory)", data: reg });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/', (req, res) => {
  res.send('ShieldShift API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
