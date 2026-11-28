import axios from 'axios';
import { clearToken, getToken } from './token';

// Empty baseURL = same origin, so the Vite proxy (see vite.config.js) forwards
// /api/... to the Spring Boot backend. Set VITE_API_URL to call it directly.
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach the token to every request that has one.
apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// The backend answers 401 "Invalid or expired JWT" for a bad token.
// Clear it and tell the app so the user is sent back to /login.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || '';
    const isUserCall = url.includes('/api/users/'); // login, register, verify-otp
    if (status === 401 && !isUserCall && getToken()) {
      clearToken();
      window.dispatchEvent(new Event('fundoo:unauthorized'));
    }
    return Promise.reject(error);
  }
);

export default apiClient;
