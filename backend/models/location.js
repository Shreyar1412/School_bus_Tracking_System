const mongoose = require("mongoose");

const LocationSchema = new mongoose.Schema({
  vehicleId: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  speed: { type: Number, default: 0 },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Location", LocationSchema);
