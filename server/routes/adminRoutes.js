import express from "express";
import supabase from "../config/supabase.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

router.get("/dashboard", adminAuth, async (req, res) => {
  try {
    const { data: orders } = await supabase.from("orders").select("*");
    const { data: products } = await supabase.from("products").select("*");
    const { data: projects } = await supabase.from("projects").select("*");
    const { data: savedBuilders } = await supabase
      .from("saved_builders")
      .select("*");

    const totalRevenue =
      orders?.reduce(
        (sum, order) => sum + Number(order.total_amount || order.total || 0),
        0
      ) || 0;

    const paidOrders =
      orders?.filter((order) => order.payment_status === "Paid").length || 0;

    const codOrders =
      orders?.filter((order) => order.payment_method === "Cash on Delivery")
        .length || 0;

    res.json({
      orders: orders?.length || 0,
      projects: projects?.length || 0,
      savedBuilders: savedBuilders?.length || 0,
      products: products?.length || 0,
      totalRevenue,
      paidOrders,
      codOrders,
      recentOrders: orders?.slice(0, 5) || [],
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to load admin dashboard" });
  }
});

export default router;