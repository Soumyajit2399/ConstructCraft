import apiClient from "./apiClient";

export const getDashboardStats = async () => {
  try {
    const [ordersRes, buildersRes, productsRes] = await Promise.all([
      apiClient.get("/orders"),
      apiClient.get("/builders"),
      apiClient.get("/products"),
    ]);

    return {
      orderCount: ordersRes.data?.length || 0,
      builderCount: buildersRes.data?.length || 0,
      productCount: productsRes.data?.length || 0,
    };
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return {
      orderCount: 0,
      builderCount: 0,
      productCount: 0,
    };
  }
};
