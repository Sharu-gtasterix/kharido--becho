// src/api/client.ts
import axios from 'axios';
import { Platform } from 'react-native';

// Your backend is running on 8087 (Swagger confirms this).
const PORT = 8087;

export const API_BASE_URL =
  Platform.OS === 'android'
    ? `http:// 192.168.1.19:${PORT}` // Android emulator -> host
    : `http://localhost:${PORT}`; // iOS simulator / desktop

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// (Optional) simple request/response logs for debugging
api.interceptors.request.use((config) => {
  console.log('[REQ]', config.method?.toUpperCase(), config.baseURL + config.url, config.data);
  return config;
});
api.interceptors.response.use(
  (res) => {
    console.log('[RES]', res.status, res.config.url, res.data);
    return res;
  },
  (err) => {
    console.log('[ERR]', err?.response?.status, err?.config?.url, err?.response?.data || err?.message);
    return Promise.reject(err);
  }
);

export default api;
