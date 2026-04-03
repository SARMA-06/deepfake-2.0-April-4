import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const systemService = {
  getStatus: () => apiClient.get('/system/status'),
  getIncidents: () => apiClient.get('/incidents'),
};

export const analysisService = {
  scanMedia: (data) => apiClient.post('/scan', data),
  analyzeFile: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.post('/analyze_file', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export default apiClient;
