import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('spotify_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: async (email, password) => {
    const response = await api.post('/login', { email, password });
    return response.data;
  },
  verify: async () => {
    const response = await api.get('/verify');
    return response.data;
  },
};

// Songs API
export const songsAPI = {
  getAll: async () => {
    const response = await api.get('/songs');
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/songs/${id}`);
    return response.data;
  },
};

// Playlists API
export const playlistsAPI = {
  getAll: async () => {
    const response = await api.get('/playlists');
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/playlists/${id}`);
    return response.data;
  },
};

export default api;
