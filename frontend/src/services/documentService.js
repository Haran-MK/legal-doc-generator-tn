import api from './api';

/**
 * Document management service placeholders.
 * Backend endpoints will be integrated in a later phase.
 */
const documentService = {
  async getDocuments() {
    return api.get('/api/documents');
  },

  async getDocumentById(id) {
    return api.get(`/api/documents/${id}`);
  },

  async createRentalAgreement(payload) {
    return api.post('/api/documents/rental', payload);
  },

  async createNDA(payload) {
    return api.post('/api/documents/nda', payload);
  },

  async updateDocument(id, payload) {
    return api.put(`/api/documents/${id}`, payload);
  },

  async reviewDocument(payload) {
    return api.post('/api/documents/review', payload);
  },

  async deleteDocument(id) {
    return api.delete(`/api/documents/${id}`);
  },

  async downloadDocumentPdf(id, payload) {
    return api.post(`/api/documents/${id}/pdf`, payload, {
      responseType: 'blob',
    });
  },
};

export default documentService;
