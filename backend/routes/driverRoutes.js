const express = require("express");
const router = express.Router();
const Driver = require("../models/driver");

// ⭐ CREATE DRIVER
router.post("/", async (req, res) => {
  try {
    const driver = await Driver.create(req.body);
    res.json({ ok: true, driver });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ⭐ GET ALL DRIVERS
router.get("/", async (req, res) => {
  try {
    const drivers = await Driver.find();
    res.json(drivers);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ⭐ GET ONE DRIVER BY ID
router.get("/:id", async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);
    if (!driver) return res.status(404).json({ error: "Driver not found" });
    res.json(driver);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ⭐ UPDATE DRIVER
router.put("/:id", async (req, res) => {
  try {
    const updated = await Driver.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ ok: true, updated });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ⭐ DELETE DRIVER
router.delete("/:id", async (req, res) => {
  try {
    await Driver.findByIdAndDelete(req.params.id);
    res.json({ ok: true, message: "Driver deleted" });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

module.exports = router;
