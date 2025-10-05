import express from "express";
import db from "../config/database.js";
import { auth } from "../middleware/auth.js"; // named import

const router = express.Router();

// Get ratings (authenticated)
router.get("/", auth, async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT r.*, u.name as user_name FROM ratings r LEFT JOIN users u ON r.user_id = u.id"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Add a rating (authenticated)
router.post("/", auth, async (req, res) => {
  try {
    const { user_id, report_id, rating } = req.body;
    const [rows] = await db.query(
      "INSERT INTO ratings (user_id, report_id, rating) VALUES (?, ?, ?)",
      [user_id, report_id, rating]
    );
    res.json({ message: "Rating added", ratingId: rows.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
