import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import Login from '../pages/Login';
import Register from '../pages/Register';
import authService from '../services/authService';

vi.mock('../services/authService', () => ({
  default: {
    login: vi.fn(),
    register: vi.fn(),
  },
}));

function renderWithProviders(ui) {
  return render(
    <AuthProvider>
      <MemoryRouter>{ui}</MemoryRouter>
    </AuthProvider>
  );
}

describe('Login & Register Pages', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('validates Login fields, toggles password visibility, and handles backend error honestly', async () => {
    const user = userEvent.setup();
    authService.login.mockRejectedValueOnce(new Error('Network Error'));

    renderWithProviders(<Login />);

    await user.click(screen.getByRole('button', { name: /^login$/i }));
    expect(screen.getByText(/email address is required/i)).toBeInTheDocument();
    expect(screen.getByText(/password is required/i)).toBeInTheDocument();
    expect(authService.login).not.toHaveBeenCalled();

    const passwordInput = screen.getByLabelText(/^password/i);
    expect(passwordInput).toHaveAttribute('type', 'password');
    await user.click(screen.getByRole('button', { name: /show password/i }));
    expect(passwordInput).toHaveAttribute('type', 'text');

    await user.type(screen.getByLabelText(/email address/i), 'test@example.com');
    await user.type(passwordInput, 'password123');
    await user.click(screen.getByRole('button', { name: /^login$/i }));

    expect(
      await screen.findByText(/authentication backend is not connected yet/i)
    ).toBeInTheDocument();
  });

  it('validates Register fields and prevents submission on mismatch or missing terms', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Register />);

    await user.type(screen.getByLabelText(/full name/i), 'Arjun');
    await user.type(screen.getByLabelText(/email address/i), 'arjun@example.com');
    await user.type(screen.getByLabelText(/^password/i), 'short');
    await user.type(screen.getByLabelText(/^confirm password/i), 'different');
    await user.click(screen.getByRole('button', { name: /create account/i }));

    expect(screen.getByText(/at least 8 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
    expect(
      screen.getByText(/must accept the terms and conditions/i)
    ).toBeInTheDocument();
    expect(authService.register).not.toHaveBeenCalled();
  });
});
