import apiClient from '../utils/apiClient';
import { ENDPOINTS } from './endpoints';

// Backend expects { firstName, email, password } and replies { message }.
export const registerUser = (data) => apiClient.post(ENDPOINTS.auth.register, data);

// Backend expects { email, otp } where otp is exactly 6 digits.
export const verifyOtp = (data) => apiClient.post(ENDPOINTS.auth.verifyOtp, data);

// Backend expects { email, password } and replies { token, message }.
export const loginUser = (data) => apiClient.post(ENDPOINTS.auth.login, data);

export const forgotPassword = (data) => apiClient.post(ENDPOINTS.auth.forgotPassword, data);
export const resetPassword = (data) => apiClient.post(ENDPOINTS.auth.resetPassword, data);

export const extractToken = (response) => {
  const data = response.data;
  if (typeof data === 'string') return data;
  return data?.token || data?.jwt || data?.accessToken || data?.data?.token || null;
};
