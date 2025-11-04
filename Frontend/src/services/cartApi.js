export const getCart = async () => {
  const { data } = await api.get("/cart");
  return data;
};

export const addToCart = async (productId, quantity) => {
  const { data } = await api.post("/cart", { productId, quantity });
  return data;
};

export const removeFromCart = async (itemId) => {
  const { data } = await api.delete(`/cart/${itemId}`);
  return data;
};
