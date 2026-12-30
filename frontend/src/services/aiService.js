import api from './api';

/**
 * AI assistance service endpoints proxied through the Express backend.
 * Never call Gemini directly from React or expose API keys in frontend code.
 */
const aiService = {
  async checkHealth() {
    return api.get('/ai/health');
  },

  async explainClause(payload) {
    return api.post('/ai/explain-clause', payload);
  },

  async draftCustomClause(payload) {
    return api.post('/ai/draft-custom-clause', payload);
  },

  async searchLegalInfo(payload) {
    return api.post('/ai/search-legal-info', payload);
  },
};

export default aiService;
