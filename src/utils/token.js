const TOKEN_KEY = 'token';
const EMAIL_KEY = 'fundoo_email';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);

export const getStoredEmail = () => localStorage.getItem(EMAIL_KEY) || '';
export const setStoredEmail = (email) => localStorage.setItem(EMAIL_KEY, email || '');

export const clearToken = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(EMAIL_KEY);
};
