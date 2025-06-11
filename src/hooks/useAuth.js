import { createContext, useContext, useReducer, useEffect } from 'react';
import { authAPI, setTokens, clearTokens, getToken } from '../lib/api';

// Auth context
const AuthContext = createContext();

// Auth reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case 'RESTORE_SESSION':
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        loading: false,
      };
    case 'LOGIN':
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        loading: false,
      };
    case 'LOGOUT':
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        loading: false,
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: true,
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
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

  useEffect(() => {
    const initializeAuth = async () => {
      const accessToken = getToken();
      if (accessToken) {
        try {
          // The interceptor will handle refreshing the token if needed
          const response = await authAPI.getProfile();
          dispatch({ type: 'RESTORE_SESSION', payload: { user: response.data.user } });
        } catch (error) {
          console.error('Could not restore session:', error.message);
          dispatch({ type: 'LOGOUT' });
        }
      } else {
        dispatch({ type: 'LOGOUT' });
      }
    };
    initializeAuth();
  }, []); // Empty dependency array ensures this runs only once on mount

  // Login function
  const login = async (email, password) => {
    try {
      dispatch({ type: 'SET_LOADING' });
      dispatch({ type: 'CLEAR_ERROR' });
      const response = await authAPI.login({ email, password });
      const { accessToken, refreshToken, user } = response.data;
      setTokens(accessToken, refreshToken);
      dispatch({ type: 'LOGIN', payload: { user } });
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Login failed';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Logout function
  const logout = async () => {
    try {
      // Future: Call logout endpoint if you have one
    } finally {
      clearTokens();
      dispatch({ type: 'LOGOUT' });
    }
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = { ...state, login, logout, clearError };

  return (
    <AuthContext.Provider value={value}>
      {!state.loading && children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};