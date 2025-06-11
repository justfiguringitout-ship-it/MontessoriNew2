import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Token management functions
export const getToken = () => localStorage.getItem('accessToken');
export const getRefreshToken = () => localStorage.getItem('refreshToken');
export const setTokens = (accessToken, refreshToken) => {
  localStorage.setItem('accessToken', accessToken);
  if (refreshToken) {
    localStorage.setItem('refreshToken', refreshToken);
  }
};
export const clearTokens = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
};

// Create an axios instance for API calls
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // <-- Add this line
});

// Add a request interceptor to include the token in headers
api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Create a separate, non-intercepted instance for the refresh token call
const refreshApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Add a response interceptor to handle automatic token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check if the error is 401 and we haven't already retried
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = getRefreshToken();
        if (!refreshToken) {
          // If no refresh token is available, we can't refresh.
          clearTokens();
          if (window.location.pathname !== '/auth/login') {
            window.location.href = '/auth/login';
          }
          return Promise.reject(error);
        }

        console.log('Access token expired. Attempting to refresh...');
        const { data } = await refreshApi.post('/auth/refresh', { refreshToken });

        setTokens(data.accessToken, data.refreshToken);

        // Update the authorization header with the new token
        originalRequest.headers['Authorization'] = `Bearer ${data.accessToken}`;
        
        console.log('Token refreshed successfully. Retrying original request...');
        return api(originalRequest);
        
      } catch (refreshError) {
        console.error('Unable to refresh token:', refreshError);
        clearTokens();
        if (window.location.pathname !== '/auth/login') {
          window.location.href = '/auth/login';
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// API function collections
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: (refreshToken) => api.post('/auth/logout', { refreshToken }),
  getProfile: () => api.get('/auth/profile'),
  refreshToken: (refreshToken) => refreshApi.post('/auth/refresh', { refreshToken }),
};

export const generationAPI = {
  generateActivity(data) {
    return api.post('/generate/activity', data);
  },
  generateWordWorksheet(data) {
    return api.post('/generate/worksheet', data, { responseType: 'blob' });
  },
  generateColoringPage(data) {
    return api.post('/generate/coloring-page', data, { responseType: 'blob' });
  },
};

export const subscriptionAPI = {
  createCheckoutSession(data) {
    return api.post('/subscription/create-checkout-session', data);
  },
  createPortalSession() {
    return api.post('/subscription/create-portal-session');
  },
};

// Content API functions
export const contentAPI = {
  search(params) {
    return api.get('/content/search', { params });
  },
  getById(id) {
    return api.get(`/content/${id}`);
  },
  rate(id, data) {
    return api.post(`/content/${id}/rate`, data);
  },
  flag(id, data) {
    return api.post(`/content/${id}/flag`, data);
  },
  getTrending() {
    return api.get('/content/discover/trending');
  },
  getRecommendations(params) {
    return api.get('/content/discover/recommendations', { params });
  },
};

// User API functions
export const userAPI = {
  getProfile() {
    return api.get('/user/profile');
  },
  updateProfile(data) {
    return api.put('/user/profile', data);
  },
  getSubscription() {
    return api.get('/user/subscription');
  },
  getUsage() {
    return api.get('/user/usage');
  },
  getCollections() {
    return api.get('/user/collections');
  },
  createCollection(data) {
    return api.post('/user/collections', data);
  },
};

// Admin API functions
export const adminAPI = {
  getDashboardOverview() {
    return api.get('/admin/dashboard/overview');
  },
  getModerationQueue(params) {
    return api.get('/admin/moderation/queue', { params });
  },
  reviewModerationItem(itemId, data) {
    return api.post(`/admin/moderation/${itemId}/review`, data);
  },
  getUserAnalytics(params) {
    return api.get('/admin/users/analytics', { params });
  },
  getContentQualityReport() {
    return api.get('/admin/content/quality-report');
  },
};

export default api;