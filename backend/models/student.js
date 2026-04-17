const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNo: { type: String, required: true },
  class: { type: String },
  parentName: { type: String },
  parentPhone: { type: String },
  parentEmail: { type: String, unique: false },
  parentPassword: { type: String },    // hashed password
  role: { type: String, default: "parent" },

  routeId: { type: mongoose.Schema.Types.ObjectId, ref: "Route" },

  pickupPoint: {
    name: String,
    lat: Number,
    lng: Number
  },

  dropPoint: {
    name: String,
    lat: Number,
    lng: Number
  },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Student", StudentSchema);
