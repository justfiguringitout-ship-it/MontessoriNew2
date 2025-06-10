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
});

// Add a response interceptor to handle automatic token refresh
api.interceptors.response.use(
  (response) => {
    // If the response is successful, just return it
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Check if the error is 401 and we haven't already tried to refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = getRefreshToken();
      
      if (refreshToken) {
        try {
          console.log('Access token expired, attempting to refresh...');
          
          // Use the separate refreshApi instance to avoid interceptor loops
          const response = await refreshApi.post('/auth/refresh', { refreshToken });
          const { accessToken: newAccessToken, refreshToken: newRefreshToken } = response.data;
          
          // Update stored tokens
          setTokens(newAccessToken, newRefreshToken);
          
          // Update the Authorization header for the original request
          originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
          
          console.log('Token refreshed successfully, retrying original request...');
          
          // Retry the original request with the new token
          return api(originalRequest);
        } catch (refreshError) {
          console.error('Token refresh failed:', refreshError);
          
          // If refresh fails, clear tokens and redirect to login
          clearTokens();
          
          // If we're not already on the login page, redirect
          if (window.location.pathname !== '/login' && window.location.pathname !== '/') {
            window.location.href = '/login';
          }
          
          return Promise.reject(refreshError);
        }
      } else {
        // No refresh token available, clear tokens and redirect
        console.log('No refresh token available, redirecting to login...');
        clearTokens();
        
        if (window.location.pathname !== '/login' && window.location.pathname !== '/') {
          window.location.href = '/login';
        }
      }
    }

    // For all other errors, or if retry failed, reject the promise
    return Promise.reject(error);
  }
);

// API function collections
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: (refreshToken) => api.post('/auth/logout', { refreshToken }),
  getProfile: () => api.get('/auth/profile'),
  refreshToken: (refreshToken) => api.post('/auth/refresh', { refreshToken }),
  // Add other auth-related calls here
};

export const generationAPI = {
  generateActivity: (data) => api.post('/generate/activity', data),
  // Add other generation-related calls here
};

export const subscriptionAPI = {
  createCheckoutSession: (data) => api.post('/subscription/create-checkout-session', data),
  createPortalSession: () => api.post('/subscription/create-portal-session'),
};

// Content API functions
export const contentAPI = {
  search: (params) => api.get('/content/search', { params }),
  getById: (id) => api.get(`/content/${id}`),
  rate: (id, data) => api.post(`/content/${id}/rate`, data),
  flag: (id, data) => api.post(`/content/${id}/flag`, data),
  getTrending: () => api.get('/content/discover/trending'),
  getRecommendations: (params) => api.get('/content/discover/recommendations', { params }),
};

// User API functions
export const userAPI = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data) => api.put('/user/profile', data),
  getSubscription: () => api.get('/user/subscription'),
  getUsage: () => api.get('/user/usage'),
  getCollections: () => api.get('/user/collections'),
  createCollection: (data) => api.post('/user/collections', data),
};

// Admin API functions
export const adminAPI = {
  getDashboardOverview: () => api.get('/admin/dashboard/overview'),
  getModerationQueue: (params) => api.get('/admin/moderation/queue', { params }),
  reviewModerationItem: (itemId, data) => api.post(`/admin/moderation/${itemId}/review`, data),
  getUserAnalytics: (params) => api.get('/admin/users/analytics', { params }),
  getContentQualityReport: () => api.get('/admin/content/quality-report'),
};

export default api;