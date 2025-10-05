// backend/routes/reports.js
import express from "express";
import db from "../db.js"; // make sure db.js uses `export default db`
import { auth } from "../middleware/auth.js"; // named export
import { roleCheck } from "../middleware/roleCheck.js"; // named export

const router = express.Router();

// Lecturer submits report
router.post("/", auth, roleCheck(["lecturer"]), async (req, res) => {
  const {
    class_id,
    week_of_reporting,
    date_of_lecture,
    topic_taught,
    learning_outcomes,
    recommendations,
    actual_students_present,
    total_registered_students
  } = req.body;
  try {
    await db.query(
      `INSERT INTO reports 
      (class_id, lecturer_id, week_of_reporting, date_of_lecture, topic_taught, learning_outcomes, recommendations, actual_students_present, total_registered_students)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        class_id,
        req.user.id,
        week_of_reporting,
        date_of_lecture,
        topic_taught,
        learning_outcomes,
        recommendations,
        actual_students_present,
        total_registered_students
      ]
    );
    res.json({ message: "Report submitted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// PRL / PL / Lecturer: Get reports
router.get("/", auth, roleCheck(["PRL","PL","lecturer"]), async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT r.*, cl.course_id AS course_ref
      FROM reports r
      LEFT JOIN classes cl ON r.class_id = cl.id
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// PRL adds feedback
router.put("/:id/feedback", auth, roleCheck(["PRL"]), async (req, res) => {
  const { id } = req.params;
  const { prl_feedback, status } = req.body;
  try {
    await db.query(
      "UPDATE reports SET prl_feedback = ?, status = ? WHERE id = ?",
      [prl_feedback, status || "reviewed", id]
    );
    res.json({ message: "Feedback added" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
