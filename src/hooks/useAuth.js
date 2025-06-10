import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { authAPI, setTokens, clearTokens, getToken, getRefreshToken } from '../lib/api';

// Auth context
const AuthContext = createContext();

// Auth reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case 'INITIALIZE':
      return {
        ...state,
        isAuthenticated: !!action.payload.user,
        user: action.payload.user,
        loading: false,
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
        loading: false,
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    case 'LOGOUT':
      return {
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      };
    default:
      return state;
  }
};

// Initial state
const initialState = {
  user: null,
  isAuthenticated: false,
  loading: true,
  error: null,
};

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const initializeAuth = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    const accessToken = getToken();
    const refreshToken = getRefreshToken();

    if (!accessToken) {
      dispatch({ type: 'LOGOUT' });
      return;
    }

    try {
      // First, try to get the profile with the existing token
      const response = await authAPI.getProfile();
      dispatch({ type: 'SET_USER', payload: response.data.user });
    } catch (error) {
      // If it fails with 401, the token is likely expired. Try to refresh.
      if (error.response?.status === 401 && refreshToken) {
        try {
          const refreshResponse = await authAPI.refreshToken(refreshToken);
          const { accessToken: newAccessToken, refreshToken: newRefreshToken } = refreshResponse.data;
          setTokens(newAccessToken, newRefreshToken);
          
          // After refreshing, get the profile again with the new token
          const profileResponse = await authAPI.getProfile();
          dispatch({ type: 'SET_USER', payload: profileResponse.data.user });
        } catch (refreshError) {
          // If refresh fails, the refresh token is also invalid. Log out.
          clearTokens();
          dispatch({ type: 'LOGOUT' });
        }
      } else {
        // For any other errors, or if there's no refresh token, log out.
        clearTokens();
        dispatch({ type: 'LOGOUT' });
      }
    }
  }, []);

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  // Login function
  const login = async (email, password) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'CLEAR_ERROR' });
      
      const response = await authAPI.login({ email, password });
      const { accessToken, refreshToken, user } = response.data;
      
      setTokens(accessToken, refreshToken);
      dispatch({ type: 'SET_USER', payload: user });
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Login failed';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Register function
  const register = async (email, password, confirmPassword) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'CLEAR_ERROR' });
      
      const response = await authAPI.register({ 
        email, 
        password, 
        confirmPassword 
      });
      
      dispatch({ type: 'SET_LOADING', payload: false });
      return { 
        success: true, 
        requiresEmailVerification: response.data.requiresEmailVerification,
        message: response.data.message 
      };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Registration failed';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Logout function
  const logout = async () => {
    try {
      const refreshToken = getRefreshToken();
      if (refreshToken) {
        await authAPI.logout(refreshToken);
      }
    } catch (error) {
      console.error('Logout API call failed:', error);
    } finally {
      clearTokens();
      dispatch({ type: 'LOGOUT' });
    }
  };

  // Verify email function
  const verifyEmail = async (token) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const response = await authAPI.verifyEmail(token);
      dispatch({ type: 'SET_LOADING', payload: false });
      
      return { success: true, message: response.data.message };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Email verification failed';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Forgot password function
  const forgotPassword = async (email) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const response = await authAPI.forgotPassword(email);
      dispatch({ type: 'SET_LOADING', payload: false });
      
      return { success: true, message: response.data.message };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to send reset email';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Reset password function
  const resetPassword = async (token, newPassword, confirmPassword) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const response = await authAPI.resetPassword({ 
        token, 
        newPassword, 
        confirmPassword 
      });
      dispatch({ type: 'SET_LOADING', payload: false });
      
      return { success: true, message: response.data.message };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Password reset failed';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Change password function
  const changePassword = async (currentPassword, newPassword, confirmPassword) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const response = await authAPI.changePassword({ 
        currentPassword, 
        newPassword, 
        confirmPassword 
      });
      dispatch({ type: 'SET_LOADING', payload: false });
      
      return { success: true, message: response.data.message };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Password change failed';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Refresh user data
  const refreshUser = async () => {
    try {
      const response = await authAPI.getProfile();
      dispatch({ type: 'SET_USER', payload: response.data.user });
      return response.data.user;
    } catch (error) {
      console.error('Failed to refresh user data:', error);
      return null;
    }
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    ...state,
    login,
    register,
    logout,
    verifyEmail,
    forgotPassword,
    resetPassword,
    changePassword,
    refreshUser,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};