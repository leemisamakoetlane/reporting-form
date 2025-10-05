import pool from "../config/database.js";

export const getReports = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM reports");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const createReport = async (req, res) => {
  try {
    const { class_id, actual_students_present, total_registered_students, recommendations } = req.body;
    const [rows] = await pool.query(
      "INSERT INTO reports (class_id, actual_students_present, total_registered_students, recommendations) VALUES (?,?,?,?)",
      [class_id, actual_students_present, total_registered_students, recommendations]
    );
    res.json({ message: "Report created", reportId: rows.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
