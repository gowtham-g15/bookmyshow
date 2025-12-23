const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema({
  seatId: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['AVAILABLE', 'HELD', 'BOOKED'],
    default: 'AVAILABLE'
  },
  holdExpiresAt: Date,
  bookedAt: Date,
  bookedBy: String,
  holdId: String
});

const showSchema = new mongoose.Schema({
  name: { type: String, required: true },
  date: { type: Date, default: Date.now },
  seats: [seatSchema]
}, { timestamps: true });

module.exports = mongoose.model('Show', showSchema);
