import express from "express";
import supabase from "../config/supabase.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

<<<<<<< HEAD
// GET all builders
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("builders")
      .select("*");

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET builders by city
router.get("/city/:city", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("builders")
      .select("*")
      .eq("city", req.params.city);

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single builder
router.get("/:id", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("builders")
      .select("*")
      .eq("id", req.params.id)
      .single();

    if (error) {
      return res.status(404).json({ error: "Builder not found" });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create builder (ADMIN ONLY)
router.post("/", adminAuth, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("builders")
      .insert([req.body])
      .select();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.status(201).json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update builder (ADMIN ONLY)
router.put("/:id", adminAuth, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("builders")
      .update(req.body)
      .eq("id", req.params.id)
      .select();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE builder (ADMIN ONLY)
router.delete("/:id", adminAuth, async (req, res) => {
  try {
    const { error } = await supabase
      .from("builders")
      .delete()
      .eq("id", req.params.id);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ message: "Builder deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
=======
router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("builders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return res.status(500).json({ message: error.message });

  res.json(data);
});

router.patch("/:id/approve", adminAuth, async (req, res) => {
  const { data, error } = await supabase
    .from("builders")
    .update({ status: "Approved" })
    .eq("id", req.params.id)
    .select();

  if (error) return res.status(500).json({ message: error.message });

  res.json(data);
});

router.patch("/:id/reject", adminAuth, async (req, res) => {
  const { data, error } = await supabase
    .from("builders")
    .update({ status: "Rejected" })
    .eq("id", req.params.id)
    .select();

  if (error) return res.status(500).json({ message: error.message });

  res.json(data);
});

export default router;
>>>>>>> 4127b1f (Dashboard navigation fix, admin dashboard updates, builders route fix)
