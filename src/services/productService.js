import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const getProducts = async () => {
  try {
    const { data } = await api.get("/products");
    return data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

export const createProduct = async (productData) => {
  try {
    const { data } = await api.post("/products", productData);
    return data;
  } catch (error) {
    console.error("Error creating product:", error);
    throw error;
  }
};