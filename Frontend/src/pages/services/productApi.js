import axiosInstance from "./api";

export const getProducts = async () => {
  const { data } = await axiosInstance.get("/products");
  return data;
};

export const getProductById = async (id) => {
  const { data } = await axiosInstance.get(`/products/${id}`);
  return data;
};

export const createProduct = async (productData) => {
  const { data } = await axiosInstance.post("/products", productData);
  return data;
};

export const updateProduct = async (id, updatedData) => {
  const { data } = await axiosInstance.put(`/products/${id}`, updatedData);
  return data;
};

export const deleteProduct = async (id) => {
  const { data } = await axiosInstance.delete(`/products/${id}`);
  return data;
};
