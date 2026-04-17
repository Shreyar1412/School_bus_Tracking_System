const express = require("express");
const router = express.Router();
const Feedback = require("../models/feedback");

// CREATE FEEDBACK
router.post("/", async (req, res) => {
  try {
    const feedback = await Feedback.create(req.body);
    res.json({ ok: true, feedback });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// GET ALL FEEDBACK
router.get("/", async (req, res) => {
  try {
    const list = await Feedback.find()
      .populate("tripId")
      .populate("studentId");
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE FEEDBACK
router.delete("/:id", async (req, res) => {
  try {
    await Feedback.findByIdAndDelete(req.params.id);
    res.json({ ok: true, message: "Feedback deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
