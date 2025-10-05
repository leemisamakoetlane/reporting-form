import express from "express";
import db from "../db.js"; // adjust path if needed
import { auth } from "../middleware/auth.js";
import { roleCheck } from "../middleware/roleCheck.js";

const router = express.Router();

// Create class (PL only)
router.post("/", auth, roleCheck(["PL"]), async (req, res) => {
  const { course_id, class_name, lecturer_id, venue, scheduled_time, total_registered } = req.body;

  try {
    await db.query(
      "INSERT INTO classes (course_id, class_name, lecturer_id, venue, scheduled_time, total_registered) VALUES (?, ?, ?, ?, ?, ?)",
      [course_id, class_name, lecturer_id, venue, scheduled_time, total_registered]
    );
    res.json({ message: "Class created" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Get all classes (any authenticated user)
router.get("/", auth, async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM classes");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
