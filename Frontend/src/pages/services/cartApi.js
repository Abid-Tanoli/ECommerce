import axiosInstance from "./api";

export const getCart = async () => {
  const { data } = await axiosInstance.get("/cart");

  return Array.isArray(data) ? data[0] : data;
};

export const addToCart = async (productId, qty = 1) => {
  const { data } = await axiosInstance.post("/cart/add", {
    productId,
    qty,
  });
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
