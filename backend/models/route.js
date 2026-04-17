const mongoose = require("mongoose");

const RouteSchema = new mongoose.Schema({
  name: { type: String, required: true },
  stops: [{ name: String, lat: Number, lng: Number, order: Number }],
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Route", RouteSchema);
