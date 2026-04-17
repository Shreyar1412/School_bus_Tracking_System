const express = require("express");
const router = express.Router();
const Student = require("../models/student");
const Driver = require("../models/driver");
const Admin = require("../models/admin");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// helper
function makeToken(user) {
    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET || "secret123",
        { expiresIn: "7d" }
    );
}

// ---------- Registration routes (optional but helpful for testing) ----------
// Register Parent (creates a student record with parent credentials)
// body: { name, rollNo, parentName, parentEmail, parentPassword, ... }
router.post("/parent/register", async (req, res) => {
  try {
    const { parentPassword } = req.body;
    const hash = parentPassword ? await bcrypt.hash(parentPassword, 10) : undefined;
    const data = { ...req.body, parentPassword: hash, role: "parent" };
    const student = await Student.create(data);
    res.json({ ok: true, student });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Register Driver
router.post("/driver/register", async (req, res) => {
  try {
    const { password } = req.body;
    const hash = password ? await bcrypt.hash(password, 10) : undefined;
    const data = { ...req.body, password: hash, role: "driver" };
    const driver = await Driver.create(data);
    res.json({ ok: true, driver });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Register Admin
router.post("/admin/register", async (req, res) => {
  try {
    const { password } = req.body;
    const hash = password ? await bcrypt.hash(password, 10) : undefined;
    const data = { ...req.body, password: hash, role: "admin" };
    const admin = await Admin.create(data);
    res.json({ ok: true, admin });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ---------------- LOGIN routes ----------------
// ---------------- LOGIN routes ----------------

// Parent Login
router.post("/parent/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ parentEmail: email });
    if (!student) {
      return res.status(400).json({ message: "Invalid email" });
    }

    const match = await bcrypt.compare(password, student.parentPassword);
    if (!match) {
      return res.status(400).json({ message: "Invalid password" });
    }

    return res.json({ token: makeToken(student), role: "parent" });

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Driver Login
router.post("/driver/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const driver = await Driver.findOne({ email });

    if (!driver) return res.status(400).json({ message: "Invalid email" });

    const match = await bcrypt.compare(password, driver.password);
    if (!match) return res.status(400).json({ message: "Invalid password" });

    return res.json({ token: makeToken(driver), role: "driver" });

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Admin Login
router.post("/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });

    if (!admin) return res.status(400).json({ message: "Invalid email" });

    const match = await bcrypt.compare(password, admin.password);
    if (!match) return res.status(400).json({ message: "Invalid password" });

    return res.json({ token: makeToken(admin), role: "admin" });

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});


module.exports = router;
