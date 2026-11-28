import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import FormField from '../components/FormField';
import { forgotPassword } from '../services/authService';
import { getErrorMessage } from '../utils/errors';
import { validateForgot } from '../utils/validators';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validateForgot({ email });
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    setLoading(true);
    try {
      await forgotPassword({ email: email.trim() });
      setSent(true);
    } catch (error) {
      setServerError(getErrorMessage(error, 'Could not send the reset email.'));
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <AuthLayout title="Check your email" subtitle={`If ${email} has an account, a reset message is on its way.`}>
        <Link to="/reset-password" className="btn btn-primary btn-block">
          I have my reset code
        </Link>
        <Link to="/login" className="center-link">
          Back to log in
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your email and we will send you a reset link."
      footer={<Link to="/login">Back to log in</Link>}
    >
      <form onSubmit={handleSubmit} className="stack" noValidate>
        <FormField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErrors({});
            setServerError('');
          }}
          error={errors.email}
        />
        {serverError && <p className="form-error" role="alert">{serverError}</p>}
        <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
          {loading ? 'Sending…' : 'Send reset email'}
        </button>
      </form>
    </AuthLayout>
  );
}
