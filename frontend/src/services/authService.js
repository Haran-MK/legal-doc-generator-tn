import api from './api';

/**
 * Authentication service placeholders.
 * Backend endpoints will be integrated in a later phase.
 */
const authService = {
  async login(credentials) {
    return api.post('/api/auth/login', credentials);
  },

  async register(userData) {
    return api.post('/api/auth/register', userData);
  },

  async logout() {
    localStorage.removeItem('auth_token');
  },

  async getCurrentUser() {
    return api.get('/api/auth/me');
  },
};

export default authService;
