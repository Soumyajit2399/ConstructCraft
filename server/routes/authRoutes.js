import express from "express";
<<<<<<< HEAD
import supabase from "../config/supabase.js";
import { createAdminSession } from "../utils/adminSessions.js";

const router = express.Router();
const adminOtpStore = new Map();

const createOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

// Admin Login Route
=======
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import supabase from "../config/supabase.js";

const router = express.Router();

>>>>>>> 4127b1f (Dashboard navigation fix, admin dashboard updates, builders route fix)
router.post("/admin-login", async (req, res) => {
  try {
    const { email, password } = req.body;

<<<<<<< HEAD
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }

    // For demo purposes: Check admin credentials against Supabase
    // In production, use proper password hashing with bcrypt
    const { data: adminUser, error } = await supabase
=======
    const { data: admin, error } = await supabase
>>>>>>> 4127b1f (Dashboard navigation fix, admin dashboard updates, builders route fix)
      .from("admins")
      .select("*")
      .eq("email", email)
      .single();

<<<<<<< HEAD
    if (error || !adminUser) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Simple password check (in production use bcrypt.compare())
    if (adminUser.password !== password) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const otp = createOtp();
    const expiresAt = Date.now() + 10 * 60 * 1000;

    adminOtpStore.set(email, {
      otp,
      expiresAt,
      admin: {
        email: adminUser.email,
        name: adminUser.name,
      },
    });

    console.log(`Admin OTP for ${email}: ${otp}`);

    res.json({
      message: "OTP generated successfully",
      email: adminUser.email,
      devOtp: process.env.NODE_ENV === "production" ? undefined : otp,
    });
  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// Admin OTP Verification Route
router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ error: "Email and OTP required" });
    }

    const savedOtp = adminOtpStore.get(email);

    if (!savedOtp) {
      return res.status(401).json({ error: "OTP not found or expired" });
    }

    if (Date.now() > savedOtp.expiresAt) {
      adminOtpStore.delete(email);
      return res.status(401).json({ error: "OTP expired" });
    }

    if (savedOtp.otp !== otp) {
      return res.status(401).json({ error: "Invalid OTP" });
    }

    adminOtpStore.delete(email);

    res.json({
      token: createAdminSession(savedOtp.admin),
      role: "admin",
      email: savedOtp.admin.email,
      name: savedOtp.admin.name,
    });
  } catch (error) {
    console.error("Admin OTP verification error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// User Login Route
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }

    // Check user credentials
    const { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

    if (error || !user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Simple password check (in production use bcrypt.compare())
    if (user.password !== password) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    res.json({
      token,
      role: "user",
      email: user.email,
      name: user.name,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// Logout Route
router.post("/logout", (req, res) => {
  res.json({ message: "Logged out successfully" });
});

export default router;
=======
    if (error || !admin) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      {
        id: admin.id,
        email: admin.email,
        role: "admin",
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Admin login successful",
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Admin login failed" });
  }
});

export default router;
>>>>>>> 4127b1f (Dashboard navigation fix, admin dashboard updates, builders route fix)
