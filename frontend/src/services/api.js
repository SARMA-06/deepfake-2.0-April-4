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
  analyzeFile: (file, country = 'GLOBAL') => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('country', country);
    return apiClient.post('/analyze_file', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  getRegionContext: (country = 'GLOBAL') => apiClient.get(`/region_context?country=${encodeURIComponent(country)}`),
  getRiskScore: (score, verdict) => apiClient.post('/risk_score', { score, verdict }),
};

export default apiClient;
