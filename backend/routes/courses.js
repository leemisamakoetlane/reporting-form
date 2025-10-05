// backend/routes/courses.js
import express from "express";
import db from "../db.js"; // make sure db.js uses `export default db`
import { auth } from "../middleware/auth.js"; // named export
import { roleCheck } from "../middleware/roleCheck.js"; // named export

const router = express.Router();

// Add course (PL)
router.post("/", auth, roleCheck(["PL"]), async (req, res) => {
  const { name, code, faculty, program_leader_id } = req.body;
  try {
    await db.query(
      "INSERT INTO courses (name, code, faculty, program_leader_id) VALUES (?, ?, ?, ?)",
      [name, code, faculty, program_leader_id]
    );
    res.json({ message: "Course added" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Get all courses
router.get("/", auth, roleCheck(["PL", "PRL", "lecturer", "student"]), async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM courses");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
