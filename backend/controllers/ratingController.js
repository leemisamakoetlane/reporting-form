import pool from "../config/database.js";

export const getRatings = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM ratings");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const addRating = async (req, res) => {
  try {
    const { user_id, report_id, rating } = req.body;
    const [rows] = await pool.query(
      "INSERT INTO ratings (user_id, report_id, rating) VALUES (?,?,?)",
      [user_id, report_id, rating]
    );
    res.json({ message: "Rating added", ratingId: rows.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
