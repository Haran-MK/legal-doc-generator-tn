import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, Lock, Mail, User } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import Button from '../components/ui/Button';
import FormInput from '../components/ui/FormInput';
import authService from '../services/authService';
import { validateRegisterForm } from '../utils/validation';

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptedTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus(null);

    const validationErrors = validateRegisterForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await authService.register({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });
      if (response?.data) {
        setStatus({
          type: 'success',
          message: 'Account created successfully. You can now sign in.',
        });
      }
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        'Unable to create account. The authentication backend is not connected yet.';
      setStatus({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start preparing structured legal documents with LegalDocs TN."
      status={status}
      footer={
        <p>
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-secondary-blue hover:text-primary-navy hover:underline"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormInput
          id="register-full-name"
          name="fullName"
          label="Full name"
          type="text"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Arjun Kumar"
          autoComplete="name"
          icon={User}
          error={errors.fullName}
          disabled={isSubmitting}
          required
        />

        <FormInput
          id="register-email"
          name="email"
          label="Email address"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          autoComplete="email"
          icon={Mail}
          error={errors.email}
          disabled={isSubmitting}
          required
        />

        <FormInput
          id="register-password"
          name="password"
          label="Password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Minimum 8 characters"
          autoComplete="new-password"
          icon={Lock}
          error={errors.password}
          disabled={isSubmitting}
          required
        />

        <FormInput
          id="register-confirm-password"
          name="confirmPassword"
          label="Confirm password"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          icon={Lock}
          error={errors.confirmPassword}
          disabled={isSubmitting}
          required
        />

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-text-secondary">
            <input
              type="checkbox"
              name="acceptedTerms"
              checked={formData.acceptedTerms}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.acceptedTerms)}
              aria-describedby={
                errors.acceptedTerms ? 'register-terms-error' : undefined
              }
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-primary-navy focus:ring-secondary-blue"
            />
            <span>
              I agree to the{' '}
              <span className="font-medium text-text-primary">
                Terms and Conditions
              </span>{' '}
              and acknowledge this is a student project, not legal advice.
            </span>
          </label>
          {errors.acceptedTerms && (
            <p
              id="register-terms-error"
              role="alert"
              className="mt-1.5 text-xs text-red-600"
            >
              {errors.acceptedTerms}
            </p>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full"
        >
          {isSubmitting && (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          )}
          <span>{isSubmitting ? 'Creating account...' : 'Create account'}</span>
        </Button>
      </form>
    </AuthLayout>
  );
}
