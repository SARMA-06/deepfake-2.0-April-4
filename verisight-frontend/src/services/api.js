import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

export const api = axios.create({
  baseURL: API_URL,
});

export const analyzeVideo = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/video/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

export const analyzeImage = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/image/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

export const analyzeNewsText = async (text) => {
  return api.post('/news/analyze', { text });
};
