import axiosInstance from "./api";

export const getCart = async () => {
  const { data } = await axiosInstance.get("/cart");
  return data;
};

export const addToCart = async (productId, quantity) => {
  const { data } = await axiosInstance.post("/cart/add", { productId, quantity });
  return data;
};

export const removeFromCart = async (productId) => {
  const { data } = await axiosInstance.delete(`/cart/remove/${productId}`);
  return data;
};

export const clearCart = async () => {
  const { data } = await axiosInstance.delete("/cart/clear");
  return data;
};
