const express = require("express");
const router = express.Router();
const Vehicle = require("../models/vehicle");

// ⭐ CREATE VEHICLE
router.post("/", async (req, res) => {
  try {
    const vehicle = await Vehicle.create(req.body);
    res.json({ ok: true, vehicle });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ⭐ GET ALL VEHICLES
router.get("/", async (req, res) => {
  try {
    const vehicles = await Vehicle.find().populate("driverId");
    res.json(vehicles);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ⭐ GET ONE VEHICLE
router.get("/:id", async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id).populate("driverId");
    if (!vehicle) return res.status(404).json({ error: "Vehicle not found" });
    res.json(vehicle);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ⭐ UPDATE VEHICLE
router.put("/:id", async (req, res) => {
  try {
    const updated = await Vehicle.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ ok: true, updated });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ⭐ DELETE VEHICLE
router.delete("/:id", async (req, res) => {
  try {
    await Vehicle.findByIdAndDelete(req.params.id);
    res.json({ ok: true, message: "Vehicle deleted" });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

module.exports = router;
