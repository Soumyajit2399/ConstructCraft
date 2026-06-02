import apiClient from "./apiClient";

export const createOrder = async (userEmail, total) => {
  try {
    const { data } = await apiClient.post("/orders", {
      user_email: userEmail,
      total_amount: total,
    });
    return data;
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
};

export const getOrders = async () => {
  try {
    const { data } = await apiClient.get("/orders");
    return data;
  } catch (error) {
    console.error("Error fetching orders:", error);
    return [];
  }
};

export const getOrderById = async (orderId) => {
  try {
    const { data } = await apiClient.get(`/orders/${orderId}`);
    return data;
  } catch (error) {
    console.error("Error fetching order:", error);
    throw error;
  }
};
