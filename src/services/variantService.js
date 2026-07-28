import axios from "axios";

const API_URL = "http://localhost:8080/api/variants";

export const getVariants = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getVariantsByProduct = async (productId) => {
  const response = await axios.get(
    `${API_URL}/product/${productId}`
  );

  return response.data;
};

export const createVariant = async (variant) => {
  const response = await axios.post(API_URL, variant);
  return response.data;
};

export const updateVariant = async (id, variant) => {
  const response = await axios.put(
    `${API_URL}/${id}`,
    variant
  );

  return response.data;
};

export const deleteVariant = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};