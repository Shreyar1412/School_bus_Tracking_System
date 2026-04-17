const mongoose = require("mongoose");

const DriverSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: false },   // set required:true if you want
  password: { type: String },                  // hashed password
  phone: String,
  licenseNo: String,
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle" },
  role: { type: String, default: "driver" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Driver", DriverSchema);
