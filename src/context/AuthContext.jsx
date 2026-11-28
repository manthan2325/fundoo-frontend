import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import {
  clearToken,
  getStoredEmail,
  getToken,
  setStoredEmail,
  setToken,
} from '../utils/token';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => getToken());
  const [email, setEmail] = useState(() => getStoredEmail());

  const login = useCallback((newToken, userEmail) => {
    setToken(newToken);
    setStoredEmail(userEmail);
    setTokenState(newToken);
    setEmail(userEmail || '');
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setTokenState(null);
    setEmail('');
  }, []);

  // apiClient fires this event when the backend rejects the token.
  useEffect(() => {
    const handleUnauthorized = () => {
      setTokenState(null);
      setEmail('');
    };
    window.addEventListener('fundoo:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('fundoo:unauthorized', handleUnauthorized);
  }, []);

  const value = useMemo(
    () => ({ token, email, isAuthenticated: Boolean(token), login, logout }),
    [token, email, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
