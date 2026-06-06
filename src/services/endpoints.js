import { API_BASE_URL } from '../utils/constants';

export const ENDPOINTS = {
  PRODUCTS: `${API_BASE_URL}/products`,
  CATEGORIES: `${API_BASE_URL}/products/categories`,
  SEARCH: `${API_BASE_URL}/products/search`,
  CATEGORY: (name) => `${API_BASE_URL}/products/category/${name}`,
  PRODUCT: (id) => `${API_BASE_URL}/products/${id}`
};
