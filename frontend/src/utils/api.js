// src/utils/api.js
import axios from 'axios';

// Locally the CRA proxy forwards /api to the backend (see "proxy" in package.json).
// In production set REACT_APP_API_URL to the deployed backend, e.g. https://shop-api.onrender.com
const api = axios.create({
  baseURL: `${process.env.REACT_APP_API_URL || ''}/api`,
  headers: { 'Content-Type': 'application/json' },
});

// Attach the login token to every request
api.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    const { token } = JSON.parse(userInfo);
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Turn an axios error into a readable message
export const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || 'Something went wrong';

export default api;
