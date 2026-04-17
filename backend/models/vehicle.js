const mongoose = require("mongoose");

const VehicleSchema = new mongoose.Schema({
  registrationNo: { type: String, required: true },
  model: String,
  capacity: Number,
  driverId: { type: mongoose.Schema.Types.ObjectId, ref: "Driver" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Vehicle", VehicleSchema);
