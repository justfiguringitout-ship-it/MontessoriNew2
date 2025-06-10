import { createContext, useContext, useReducer, useEffect } from 'react';
import { subscriptionAPI } from '../lib/api';
import { useAuth } from './useAuth';

// Subscription context
const SubscriptionContext = createContext();

// Subscription reducer
const subscriptionReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_SUBSCRIPTION':
      return { 
        ...state, 
        subscription: action.payload, 
        loading: false 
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
  subscription: null,
  loading: true,
  error: null,
};

// Subscription provider component
export const SubscriptionProvider = ({ children }) => {
  const [state, dispatch] = useReducer(subscriptionReducer, initialState);
  const { isAuthenticated, user } = useAuth();

  // Fetch subscription status when user is authenticated
  useEffect(() => {
    const fetchSubscriptionStatus = async () => {
      if (!isAuthenticated) {
        dispatch({ type: 'SET_LOADING', payload: false });
        return;
      }

      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        const response = await subscriptionAPI.getStatus();
        dispatch({ type: 'SET_SUBSCRIPTION', payload: response.data.subscription });
      } catch (error) {
        console.error('Failed to fetch subscription status:', error);
        dispatch({ type: 'SET_ERROR', payload: 'Failed to load subscription status' });
      }
    };

    fetchSubscriptionStatus();
  }, [isAuthenticated, user]);

  // Create checkout session
  const createCheckoutSession = async (tier, successUrl, cancelUrl) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'CLEAR_ERROR' });
      
      const response = await subscriptionAPI.createCheckoutSession({
        tier,
        successUrl,
        cancelUrl
      });
      
      dispatch({ type: 'SET_LOADING', payload: false });
      
      // Redirect to Stripe checkout
      if (response.data.url) {
        window.location.href = response.data.url;
      }
      
      return { success: true, ...response.data };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to create checkout session';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Create portal session for subscription management
  const createPortalSession = async (returnUrl) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'CLEAR_ERROR' });
      
      const response = await subscriptionAPI.createPortalSession({
        returnUrl
      });
      
      dispatch({ type: 'SET_LOADING', payload: false });
      
      // Redirect to Stripe portal
      if (response.data.url) {
        window.location.href = response.data.url;
      }
      
      return { success: true, ...response.data };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to create portal session';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Upgrade subscription
  const upgradeSubscription = async (tier) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'CLEAR_ERROR' });
      
      const response = await subscriptionAPI.upgradeSubscription({ tier });
      
      // Refresh subscription status
      const statusResponse = await subscriptionAPI.getStatus();
      dispatch({ type: 'SET_SUBSCRIPTION', payload: statusResponse.data.subscription });
      
      return { success: true, ...response.data };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to upgrade subscription';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Cancel subscription
  const cancelSubscription = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'CLEAR_ERROR' });
      
      const response = await subscriptionAPI.cancelSubscription();
      
      // Refresh subscription status
      const statusResponse = await subscriptionAPI.getStatus();
      dispatch({ type: 'SET_SUBSCRIPTION', payload: statusResponse.data.subscription });
      
      return { success: true, ...response.data };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to cancel subscription';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Refresh subscription status
  const refreshSubscription = async () => {
    try {
      const response = await subscriptionAPI.getStatus();
      dispatch({ type: 'SET_SUBSCRIPTION', payload: response.data.subscription });
      return response.data.subscription;
    } catch (error) {
      console.error('Failed to refresh subscription:', error);
      return null;
    }
  };

  // Check if user has access to a feature
  const hasAccess = (requiredTier) => {
    const tierLevels = {
      'free': 0,
      'premium': 1,
      'ultra_premium': 2
    };

    const userTierLevel = tierLevels[state.subscription?.tier] || 0;
    const requiredTierLevel = tierLevels[requiredTier] || 0;
    
    return userTierLevel >= requiredTierLevel;
  };

  // Check if user can generate content (within usage limits)
  const canGenerate = () => {
    if (!state.subscription) return false;
    
    // Ultra premium has unlimited generations
    if (state.subscription.tier === 'ultra_premium') return true;
    
    // Check usage limits for other tiers
    return state.subscription.usageRemaining > 0;
  };

  // Get tier display information
  const getTierInfo = (tier) => {
    const tierInfo = {
      free: {
        name: 'Free',
        price: '$0',
        period: 'forever',
        color: 'gray',
        features: ['3 generations/month', 'Basic activities', 'Community content']
      },
      premium: {
        name: 'Premium',
        price: '$9.99',
        period: 'per month',
        color: 'blue',
        features: ['10 generations/month', 'All activity types', 'PDF worksheets', 'Priority support']
      },
      ultra_premium: {
        name: 'Ultra Premium',
        price: '$19.99',
        period: 'per month',
        color: 'purple',
        features: ['Unlimited generations', 'Advanced AI features', 'Custom branding', 'Admin dashboard']
      }
    };

    return tierInfo[tier] || tierInfo.free;
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    ...state,
    createCheckoutSession,
    createPortalSession,
    upgradeSubscription,
    cancelSubscription,
    refreshSubscription,
    hasAccess,
    canGenerate,
    getTierInfo,
    clearError,
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
};

// Custom hook to use subscription context
export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};