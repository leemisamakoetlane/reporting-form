import jwt from "jsonwebtoken";

// Secret key (in production, store in .env)
const SECRET = "mysecretkey";

// Middleware to protect routes
export const auth = (req, res, next) => {
  // Get token from header
  const token = req.headers["authorization"];
  if (!token) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded; // store user info in request
    next();
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Invalid token." });
  }
};
