import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

export const fetchProducts = async (params) => {
  const response = await axios.get(`${API_BASE_URL}/api/products`, { params });
  return response.data;
};

export const fetchCategories = async () => {
  const response = await axios.get(`${API_BASE_URL}/api/products/categories`);
  return response.data;
};
