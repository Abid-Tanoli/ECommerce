import axiosInstance from "./api";

export const getProducts = async (page = 1, limit = 10, category = "") => {
  let url = `/products?page=${page}&limit=${limit}`;

  if (category) {
    url += `&category=${encodeURIComponent(category)}`;
  }

  const { data } = await axiosInstance.get(url);
  return data;
};

export const getProductById = async (id) => {
  const { data } = await axiosInstance.get(`/products/${id}`);
  return data;
};

export const getRelatedProducts = async (id) => {
  const { data } = await axiosInstance.get(`/products/related/${id}`);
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
