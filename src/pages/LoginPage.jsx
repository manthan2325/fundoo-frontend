import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import FormField from '../components/FormField';
import useAuth from '../hooks/useAuth';
import { extractToken, loginUser } from '../services/authService';
import { FEATURES } from '../services/endpoints';
import { getErrorMessage } from '../utils/errors';
import { validateLogin } from '../utils/validators';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validateLogin(formData);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    setLoading(true);
    try {
      const response = await loginUser({ email: formData.email.trim(), password: formData.password });
      const token = extractToken(response);
      if (!token) {
        setServerError('Login worked but the server did not return a token.');
        return;
      }
      login(token, formData.email.trim());
      navigate(redirectTo, { replace: true });
    } catch (error) {
      const status = error.response?.status;
      setServerError(
        status === 401 || status === 400 || status === 403
          ? getErrorMessage(error, 'Email or password is incorrect.')
          : getErrorMessage(error)
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Log in"
      subtitle="Pick up your notes where you left off."
      footer={
        <>
          New here? <Link to="/register">Create an account</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="stack" noValidate>
        <FormField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />
        <FormField label="Password" name="password" error={errors.password}>
          <div className="password-wrap">
            <input
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={formData.password}
              onChange={handleChange}
              aria-invalid={Boolean(errors.password)}
            />
            <button
              type="button"
              className="link-btn"
              onClick={() => setShowPassword((v) => !v)}
              aria-pressed={showPassword}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </FormField>

        {serverError && <p className="form-error" role="alert">{serverError}</p>}

        <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
          {loading ? 'Logging in…' : 'Log in'}
        </button>
        {FEATURES.passwordReset && (
          <Link to="/forgot-password" className="center-link">
            Forgot your password?
          </Link>
        )}
      </form>
    </AuthLayout>
  );
}
