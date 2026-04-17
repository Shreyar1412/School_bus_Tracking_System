const express = require("express");
const router = express.Router();
const Trip = require("../models/trip");

// ⭐ CREATE TRIP
router.post("/", async (req, res) => {
  try {
    const trip = await Trip.create(req.body);
    res.json({ ok: true, trip });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ⭐ GET ALL TRIPS
router.get("/", async (req, res) => {
  try {
    const trips = await Trip.find()
      .populate("routeId")
      .populate("vehicleId")
      .populate("driverId");

    res.json(trips);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ⭐ GET ONE TRIP
router.get("/:id", async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id)
      .populate("routeId")
      .populate("vehicleId")
      .populate("driverId");

    if (!trip) return res.status(404).json({ error: "Trip not found" });
    res.json(trip);

  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ⭐ UPDATE TRIP
router.put("/:id", async (req, res) => {
  try {
    const updated = await Trip.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({ ok: true, updated });

  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ⭐ DELETE TRIP
router.delete("/:id", async (req, res) => {
  try {
    await Trip.findByIdAndDelete(req.params.id);
    res.json({ ok: true, message: "Trip deleted" });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

module.exports = router;
