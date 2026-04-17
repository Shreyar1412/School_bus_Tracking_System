const express = require("express");
const router = express.Router();
const Route = require("../models/route");

// ⭐ CREATE ROUTE
router.post("/", async (req, res) => {
  try {
    const route = await Route.create(req.body);
    res.json({ ok: true, route });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ⭐ GET ALL ROUTES
router.get("/", async (req, res) => {
  try {
    const routes = await Route.find().populate("vehicleId");
    res.json(routes);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ⭐ GET ONE ROUTE
router.get("/:id", async (req, res) => {
  try {
    const route = await Route.findById(req.params.id).populate("vehicleId");
    if (!route) return res.status(404).json({ error: "Route not found" });
    res.json(route);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ⭐ UPDATE ROUTE
router.put("/:id", async (req, res) => {
  try {
    const updated = await Route.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ ok: true, updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ⭐ DELETE ROUTE
router.delete("/:id", async (req, res) => {
  try {
    await Route.findByIdAndDelete(req.params.id);
    res.json({ ok: true, message: "Route deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
