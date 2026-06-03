<<<<<<< HEAD
import { getAdminSession } from "../utils/adminSessions.js";

// Admin authentication middleware
const adminAuth = (req, res, next) => {
  try {
    const authToken = req.headers.authorization?.split(" ")[1];
    const userRole = req.headers["x-user-role"];

    if (!authToken) {
      return res.status(401).json({ error: "No authentication token provided" });
    }

    if (userRole !== "admin") {
      return res.status(403).json({ error: "Admin access required" });
    }

    const adminSession = getAdminSession(authToken);

    if (!adminSession) {
      return res.status(401).json({ error: "Invalid or expired admin token" });
    }

    req.admin = adminSession.admin;

    next();
  } catch (error) {
    res.status(500).json({ error: "Authentication error" });
  }
};

export default adminAuth;
=======
import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Admin token missing" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Admin access denied" });
    }

    req.admin = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid admin token" });
  }
};

export default adminAuth;
>>>>>>> 4127b1f (Dashboard navigation fix, admin dashboard updates, builders route fix)
