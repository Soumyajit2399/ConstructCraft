import express from "express";
import cors from "cors";
import dotenv from "dotenv";
<<<<<<< HEAD
import productRoutes from "./routes/productRoutes.js";
import builderRoutes from "./routes/builderRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import authRoutes from "./routes/authRoutes.js";
=======

import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import builderRoutes from "./routes/builderRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
>>>>>>> 4127b1f (Dashboard navigation fix, admin dashboard updates, builders route fix)

dotenv.config();

const app = express();
<<<<<<< HEAD
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.json({ message: "ConstructCraft API Server is running!", status: "ok" });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/builders", builderRoutes);
app.use("/api/orders", orderRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
=======

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("ConstructCraft Backend Running");
});

app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/products", productRoutes);
app.use("/api/builders", builderRoutes);
app.use("/api/admin", adminRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`ConstructCraft backend running on http://localhost:${PORT}`);
>>>>>>> 4127b1f (Dashboard navigation fix, admin dashboard updates, builders route fix)
});