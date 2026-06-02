import apiClient from "./apiClient";

export const getBuilders = async () => {
  try {
    const { data } = await apiClient.get("/builders");
    return data;
  } catch (error) {
    console.error("Error fetching builders:", error);
    return [];
  }
};

export const getBuildersByCity = async (city) => {
  try {
    const { data } = await apiClient.get(`/builders/city/${city}`);
    return data;
  } catch (error) {
    console.error("Error fetching builders by city:", error);
    return [];
  }
};

export const createBuilder = async (builderData) => {
  try {
    const { data } = await apiClient.post("/builders", builderData);
    return data;
  } catch (error) {
    console.error("Error creating builder:", error);
    throw error;
  }
};
