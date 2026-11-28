import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import FormField from '../components/FormField';
import useToast from '../hooks/useToast';
import { registerUser, verifyOtp } from '../services/authService';
import { FEATURES } from '../services/endpoints';
import { getErrorMessage } from '../utils/errors';
import { validateOtp, validateRegister } from '../utils/validators';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');

  const navigate = useNavigate();
  const toast = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setServerError('');
  };

  // Backend field names: firstName, email, password. confirmPassword stays in the browser.
  const sendRegistration = async () => {
    await registerUser({
      firstName: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validateRegister(formData);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    setLoading(true);
    try {
      await sendRegistration();
      if (FEATURES.otpRegistration) {
        setOtpStep(true);
        toast.success('We sent a 6-digit code to your email.');
      } else {
        toast.success('Account created. Log in to continue.');
        navigate('/login', { replace: true });
      }
    } catch (error) {
      setServerError(getErrorMessage(error, 'Could not create your account.'));
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const message = validateOtp(otp);
    if (message) {
      setOtpError(message);
      return;
    }
    setLoading(true);
    try {
      await verifyOtp({ email: formData.email.trim(), otp: otp.trim() });
      toast.success('Email verified. Log in to continue.');
      navigate('/login', { replace: true });
    } catch (error) {
      setServerError(getErrorMessage(error, 'That code did not work.'));
    } finally {
      setLoading(false);
    }
  };

  // Registering again replaces the pending registration and sends a fresh code.
  const handleResend = async () => {
    setLoading(true);
    setServerError('');
    try {
      await sendRegistration();
      toast.success('We sent a new code to your email.');
    } catch (error) {
      setServerError(getErrorMessage(error, 'Could not send a new code.'));
    } finally {
      setLoading(false);
    }
  };

  if (otpStep) {
    return (
      <AuthLayout
        title="Check your email"
        subtitle={`Enter the 6-digit code we sent to ${formData.email.trim()}. It expires in 10 minutes.`}
      >
        <form onSubmit={handleVerify} className="stack" noValidate>
          <FormField
            label="Verification code"
            name="otp"
            inputMode="numeric"
            maxLength={6}
            autoComplete="one-time-code"
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value.replace(/\D/g, ''));
              setOtpError('');
              setServerError('');
            }}
            error={otpError}
          />
          {serverError && <p className="form-error" role="alert">{serverError}</p>}
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Verifying…' : 'Verify email'}
          </button>
          <button type="button" className="link-btn center-link" onClick={handleResend} disabled={loading}>
            Send a new code
          </button>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Keep your notes in one place."
      footer={
        <>
          Already registered? <Link to="/login">Log in</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="stack" noValidate>
        <FormField label="First name" name="name" autoComplete="given-name" value={formData.name} onChange={handleChange} error={errors.name} />
        <FormField label="Email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} error={errors.email} />
        <FormField label="Password" name="password" type="password" autoComplete="new-password" value={formData.password} onChange={handleChange} error={errors.password} />
        <FormField label="Confirm password" name="confirmPassword" type="password" autoComplete="new-password" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />

        {serverError && <p className="form-error" role="alert">{serverError}</p>}

        <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
          {loading ? 'Sending code…' : 'Create account'}
        </button>
      </form>
    </AuthLayout>
  );
}
