import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, Lock, Mail } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import Button from '../components/ui/Button';
import FormInput from '../components/ui/FormInput';
import { useAuth } from '../hooks/useAuth';
import authService from '../services/authService';
import { validateLoginForm } from '../utils/validation';

export default function Login() {
  const { setUser } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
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

  const handleForgotPassword = () => {
    setStatus({
      type: 'info',
      message:
        'Password recovery will be available once the backend authentication service is connected.',
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus(null);

    const validationErrors = validateLoginForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await authService.login({
        email: formData.email.trim(),
        password: formData.password,
        rememberMe: formData.rememberMe,
      });
      if (response?.data?.user) {
        setUser(response.data.user);
        setStatus({
          type: 'success',
          message: 'Signed in successfully.',
        });
      }
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        'Unable to sign in. The authentication backend is not connected yet.';
      setStatus({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Sign in to your account"
      subtitle="Access your LegalDocs TN workspace and saved documents."
      status={status}
      footer={
        <p>
          Don&apos;t have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-secondary-blue hover:text-primary-navy hover:underline"
          >
            Create an account
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormInput
          id="login-email"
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
          id="login-password"
          name="password"
          label="Password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          autoComplete="current-password"
          icon={Lock}
          error={errors.password}
          disabled={isSubmitting}
          required
        />

        <div className="flex items-center justify-between gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-text-secondary">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              disabled={isSubmitting}
              className="h-4 w-4 rounded border-slate-300 text-primary-navy focus:ring-secondary-blue"
            />
            <span>Remember me</span>
          </label>

          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-sm font-medium text-secondary-blue transition-colors hover:text-primary-navy hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-blue"
          >
            Forgot password?
          </button>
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
          <span>{isSubmitting ? 'Signing in...' : 'Login'}</span>
        </Button>
      </form>
    </AuthLayout>
  );
}
