import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request Interceptor: Attach authentication token if it exists in local storage
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${JSON.parse(token)}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle errors globally
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const customError = {
      message: 'Something went wrong. Please try again.',
      status: error.response?.status || 500,
      data: error.response?.data || null
    };

    if (error.response) {
      // Server returned a response outside 2xx range
      customError.message = error.response.data?.message || customError.message;
    } else if (error.request) {
      // Request was made but no response received
      customError.message = 'Network error. Please check your connection.';
    }

    return Promise.reject(customError);
  }
);

export default axiosInstance;
