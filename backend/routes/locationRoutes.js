const express = require("express");
const router = express.Router();
const Location = require("../models/location");

// TEST ROUTE
router.get("/test", (req, res) => {
  res.send("LOCATION ROUTE LOADED SUCCESSFULLY");
});

// POST: Save location
router.post("/update", async (req, res) => {
  try {
    const { vehicleId, latitude, longitude, speed } = req.body;

    if (!vehicleId || latitude == null || longitude == null) {
      return res
        .status(400)
        .json({ message: "Missing vehicleId or coordinates" });
    }

    const loc = new Location({ vehicleId, latitude, longitude, speed });
    await loc.save();

    res.json({ ok: true, loc });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// GET: Latest location by vehicleId (query param)
router.get("/latest", async (req, res) => {
  try {
    const { vehicleId } = req.query;

    if (!vehicleId)
      return res.status(400).json({ message: "vehicleId required" });

    const latest = await Location.findOne({ vehicleId }).sort({
      timestamp: -1,
    });

    if (!latest)
      return res.status(404).json({ message: "No location found" });

    res.json(latest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET: last N points (optional)
router.get("/history", async (req, res) => {
  try {
    const { vehicleId, limit = 50 } = req.query;
    if (!vehicleId) return res.status(400).json({ message: "vehicleId required" });

    const data = await Location.find({ vehicleId }).sort({ timestamp: -1 }).limit(parseInt(limit,10));
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
