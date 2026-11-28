import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import FormField from '../components/FormField';
import useToast from '../hooks/useToast';
import { resetPassword } from '../services/authService';
import { getErrorMessage } from '../utils/errors';
import { validateReset } from '../utils/validators';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    token: searchParams.get('token') || '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validateReset(formData);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    setLoading(true);
    try {
      await resetPassword({
        token: formData.token.trim(),
        newPassword: formData.password,
      });
      toast.success('Password changed. Log in with your new password.');
      navigate('/login', { replace: true });
    } catch (error) {
      setServerError(getErrorMessage(error, 'Could not reset your password.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Choose a new password"
      subtitle="Use the code or token from your reset email."
      footer={<Link to="/login">Back to log in</Link>}
    >
      <form onSubmit={handleSubmit} className="stack" noValidate>
        <FormField label="Reset code" name="token" value={formData.token} onChange={handleChange} error={errors.token} />
        <FormField label="New password" name="password" type="password" autoComplete="new-password" value={formData.password} onChange={handleChange} error={errors.password} />
        <FormField label="Confirm new password" name="confirmPassword" type="password" autoComplete="new-password" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
        {serverError && <p className="form-error" role="alert">{serverError}</p>}
        <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
          {loading ? 'Saving…' : 'Change password'}
        </button>
      </form>
    </AuthLayout>
  );
}
