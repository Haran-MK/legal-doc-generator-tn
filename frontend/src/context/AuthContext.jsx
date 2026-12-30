import { useState } from 'react';
import { AuthContext } from './authContextInstance';

/**
 * Authentication context provider.
 * Holds placeholder state until backend authentication is connected.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading] = useState(false);

  const value = {
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
