import db from "../db.js";

export const getCourses = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM courses");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const addCourse = async (req, res) => {
  const { name, code, lecturer_id } = req.body;
  try {
    await db.query("INSERT INTO courses (name, code, lecturer_id) VALUES (?, ?, ?)", [
      name,
      code,
      lecturer_id,
    ]);
    res.json({ message: "Course added" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
