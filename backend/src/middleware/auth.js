import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    console.log('Auth middleware - Header:', authHeader ? 'Present' : 'Missing');
    console.log('Auth middleware - Token:', token ? token.substring(0, 20) + '...' : 'No token');

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Access token required'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    console.log('Auth middleware - Token decoded successfully, userId:', decoded.userId);
    
    // Get user from database
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      include: {
        subscription: true,
        usageTracking: {
          where: {
            monthYear: new Date().toISOString().slice(0, 7) // Current month YYYY-MM
          }
        }
      }
    });

    if (!user || user.deletedAt) {
      console.log('Auth middleware - User not found or deleted');
      return res.status(401).json({
        success: false,
        error: 'User not found'
      });
    }

    console.log('Auth middleware - User found:', user.email, 'Subscription:', user.subscription?.tier);
    req.user = user;
    next();
  } catch (error) {
    console.log('Auth middleware - Error:', error.name, error.message);
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: 'Token expired'
      });
    }
    
    return res.status(401).json({
      success: false,
      error: 'Invalid token'
    });
  }
};

export const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: 'Insufficient permissions'
      });
    }

    next();
  };
};

export const checkSubscriptionTier = (requiredTier) => {
  const tierLevels = {
    'free': 0,
    'premium': 1,
    'ultra_premium': 2
  };

  return (req, res, next) => {
    if (!req.user || !req.user.subscription) {
      return res.status(403).json({
        success: false,
        error: 'Active subscription required'
      });
    }

    const userTierLevel = tierLevels[req.user.subscription.tier] || 0;
    const requiredTierLevel = tierLevels[requiredTier] || 0;

    if (userTierLevel < requiredTierLevel) {
      return res.status(403).json({
        success: false,
        error: `${requiredTier} subscription required`
      });
    }

    next();
  };
};

export const checkUsageLimit = async (req, res, next) => {
  try {
    if (!req.user || !req.user.subscription) {
      return res.status(403).json({
        success: false,
        error: 'Active subscription required'
      });
    }

    // Usage limits by tier
    const usageLimits = {
      'free': 3,
      'premium': 10,
      'ultra_premium': -1 // Unlimited
    };

    const userTier = req.user.subscription.tier;
    const limit = usageLimits[userTier];

    // Unlimited tier
    if (limit === -1) {
      return next();
    }

    // Get current month usage
    const currentMonth = new Date().toISOString().slice(0, 7);
    const usage = req.user.usageTracking.find(u => u.monthYear === currentMonth);
    const currentUsage = usage?.generationCount || 0;

    if (currentUsage >= limit) {
      return res.status(403).json({
        success: false,
        error: 'Monthly generation limit exceeded',
        usage: {
          current: currentUsage,
          limit: limit,
          tier: userTier
        }
      });
    }

    // Add usage info to request
    req.usage = {
      current: currentUsage,
      limit: limit,
      remaining: limit - currentUsage
    };

    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Error checking usage limits'
    });
  }
};