import axios from 'axios';
import { API_BASE_URL } from '@constants';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach token later
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor — handle errors globally later
api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default api;