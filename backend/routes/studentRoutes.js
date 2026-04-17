const express = require("express");
const router = express.Router();
const Student = require("../models/student");

// CREATE STUDENT
router.post("/", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.json({ ok: true, student });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// GET ALL STUDENTS
router.get("/", async (req, res) => {
  try {
    const students = await Student.find().populate("routeId");
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ONE STUDENT
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate("routeId");
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE STUDENT
router.put("/:id", async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ ok: true, updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE STUDENT
router.delete("/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ ok: true, message: "Student deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
