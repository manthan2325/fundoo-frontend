const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isValidEmail = (email) => EMAIL_PATTERN.test(email.trim());

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) errors.email = 'Enter your email.';
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address.';
  if (!password) errors.password = 'Enter your password.';
  return errors;
}

export function validateRegister({ name, email, password, confirmPassword }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Enter your first name.';
  if (!email.trim()) errors.email = 'Enter your email.';
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address.';
  if (!password) errors.password = 'Choose a password.';
  else if (password.length < 8) errors.password = 'Use at least 8 characters.';
  else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    errors.password = 'Include at least one letter and one number.';
  }
  if (confirmPassword !== password) errors.confirmPassword = 'Passwords do not match.';
  return errors;
}

export function validateForgot({ email }) {
  const errors = {};
  if (!email.trim()) errors.email = 'Enter your email.';
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address.';
  return errors;
}

export function validateReset({ token, password, confirmPassword }) {
  const errors = {};
  if (!token.trim()) errors.token = 'Enter the code or token from your email.';
  if (!password) errors.password = 'Choose a new password.';
  else if (password.length < 8) errors.password = 'Use at least 8 characters.';
  if (confirmPassword !== password) errors.confirmPassword = 'Passwords do not match.';
  return errors;
}

// The backend requires a title (description is optional).
export function validateNote({ title }) {
  const errors = {};
  if (!title.trim()) {
    errors.note = 'Add a title before saving.';
  }
  return errors;
}

// The backend accepts exactly 6 digits.
export function validateOtp(otp) {
  if (!/^\d{6}$/.test(otp.trim())) return 'Enter the 6-digit code from your email.';
  return '';
}

// A reminder must be in the future. `value` comes from <input type="datetime-local">.
export function validateReminder(value) {
  if (!value) return 'Pick a date and time.';
  if (new Date(value).getTime() <= Date.now()) return 'Pick a time in the future.';
  return '';
}
