import api from "../services/api"

export const createOrder = async (orderData) => {
  const { data } = await api.post("/orders", orderData);
  return data;
};

export const getOrders = async () => {
  const { data } = await api.get("/orders/my");
  return data;
};
