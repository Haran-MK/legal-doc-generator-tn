const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email).trim());
}

/**
 * Validate login form fields and return a map of field-level error messages.
 */
export function validateLoginForm({ email, password }) {
  const errors = {};

  if (!email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  }

  return errors;
}

/**
 * Validate registration form fields and return a map of field-level error messages.
 */
export function validateRegisterForm({
  fullName,
  email,
  password,
  confirmPassword,
  acceptedTerms,
}) {
  const errors = {};

  if (!fullName.trim()) {
    errors.fullName = 'Full name is required.';
  }

  if (!email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 8) {
    errors.password = 'Password must be at least 8 characters long.';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (!acceptedTerms) {
    errors.acceptedTerms = 'You must accept the terms and conditions.';
  }

  return errors;
}
