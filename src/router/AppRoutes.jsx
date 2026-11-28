import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from '../components/AppShell';
import ProtectedRoute from '../components/ProtectedRoute';
import useAuth from '../hooks/useAuth';
import { FEATURES } from '../services/endpoints';
import ArchivePage from '../pages/ArchivePage';
import DashboardPage from '../pages/DashboardPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import LabelPage from '../pages/LabelPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ReminderPage from '../pages/ReminderPage';
import ResetPasswordPage from '../pages/ResetPasswordPage';
import TrashPage from '../pages/TrashPage';

// Login and register are only for signed-out visitors.
function PublicOnly({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<PublicOnly><LoginPage /></PublicOnly>} />
      <Route path="/register" element={<PublicOnly><RegisterPage /></PublicOnly>} />
      {FEATURES.passwordReset && <Route path="/forgot-password" element={<ForgotPasswordPage />} />}
      {FEATURES.passwordReset && <Route path="/reset-password" element={<ResetPasswordPage />} />}

      <Route element={<ProtectedRoute><AppShell /></ProtectedRoute>}>
        <Route path="/dashboard" element={<DashboardPage />} />
        {FEATURES.reminders && <Route path="/reminders" element={<ReminderPage />} />}
        <Route path="/archive" element={<ArchivePage />} />
        <Route path="/trash" element={<TrashPage />} />
        {FEATURES.labels && <Route path="/labels" element={<LabelPage />} />}
        {FEATURES.labels && <Route path="/labels/:labelId" element={<LabelPage />} />}
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
