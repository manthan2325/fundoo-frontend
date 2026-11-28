import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

// Only renders its children when a token exists; otherwise sends the user to /login.
export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  return isAuthenticated ? children : <Navigate to="/login" replace state={{ from: location }} />;
}
