import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Middleware to check if user has an active subscription
 * Requires auth middleware to run first to populate req.user
 */
export const requireActiveSubscription = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
        code: 'AUTH_REQUIRED'
      });
    }

    // Fetch user with subscription data
    const userWithSubscription = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        subscription: true,
        usageTracking: {
          where: {
            monthYear: new Date().toISOString().slice(0, 7) // Current month
          }
        }
      }
    });

    if (!userWithSubscription) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
        code: 'USER_NOT_FOUND'
      });
    }

    // Check if user has an active subscription
    if (!userWithSubscription.subscription || userWithSubscription.subscription.status !== 'active') {
      return res.status(403).json({
        success: false,
        error: 'Active subscription required to access this resource',
        code: 'SUBSCRIPTION_REQUIRED',
        redirectTo: '/pricing'
      });
    }

    // Check if subscription has expired
    const now = new Date();
    if (userWithSubscription.subscription.currentPeriodEnd < now) {
      return res.status(403).json({
        success: false,
        error: 'Subscription has expired. Please renew to continue.',
        code: 'SUBSCRIPTION_EXPIRED',
        redirectTo: '/pricing'
      });
    }

    // Add subscription info to request for use in downstream handlers
    req.userSubscription = {
      tier: userWithSubscription.subscription.tier,
      status: userWithSubscription.subscription.status,
      currentPeriodEnd: userWithSubscription.subscription.currentPeriodEnd,
      currentUsage: userWithSubscription.usageTracking[0]?.generationCount || 0
    };

    next();
  } catch (error) {
    console.error('Subscription middleware error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to verify subscription status',
      code: 'SUBSCRIPTION_CHECK_FAILED'
    });
  }
};

/**
 * Middleware to check usage limits based on subscription tier
 * Should be used after requireActiveSubscription
 */
export const checkUsageLimit = async (req, res, next) => {
  try {
    if (!req.userSubscription) {
      return res.status(500).json({
        success: false,
        error: 'Subscription check required before usage limit check',
        code: 'MISSING_SUBSCRIPTION_DATA'
      });
    }

    const { tier, currentUsage } = req.userSubscription;
    
    // Define usage limits per tier
    const usageLimits = {
      free: 3,           // 3 generations per month
      premium: 10,       // 10 generations per month  
      ultra_premium: -1  // Unlimited (-1 means no limit)
    };

    const limit = usageLimits[tier];
    
    // Check if user has exceeded their limit
    if (limit !== -1 && currentUsage >= limit) {
      return res.status(403).json({
        success: false,
        error: `Usage limit reached for ${tier} tier (${currentUsage}/${limit}). Please upgrade your subscription.`,
        code: 'USAGE_LIMIT_EXCEEDED',
        currentUsage,
        usageLimit: limit,
        tier,
        redirectTo: '/pricing'
      });
    }

    // Add usage info to request
    req.usageInfo = {
      currentUsage,
      usageLimit: limit,
      remaining: limit === -1 ? -1 : limit - currentUsage,
      tier
    };

    next();
  } catch (error) {
    console.error('Usage limit middleware error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to check usage limits',
      code: 'USAGE_CHECK_FAILED'
    });
  }
};

/**
 * Middleware to check if user has access to a specific tier feature
 * @param {string} requiredTier - Minimum tier required ('free', 'premium', 'ultra_premium')
 */
export const requireTier = (requiredTier) => {
  const tierHierarchy = {
    free: 0,
    premium: 1,
    ultra_premium: 2
  };

  return (req, res, next) => {
    if (!req.userSubscription) {
      return res.status(500).json({
        success: false,
        error: 'Subscription check required before tier check',
        code: 'MISSING_SUBSCRIPTION_DATA'
      });
    }

    const userTierLevel = tierHierarchy[req.userSubscription.tier] || 0;
    const requiredTierLevel = tierHierarchy[requiredTier] || 0;

    if (userTierLevel < requiredTierLevel) {
      return res.status(403).json({
        success: false,
        error: `This feature requires ${requiredTier} subscription or higher. Current tier: ${req.userSubscription.tier}`,
        code: 'INSUFFICIENT_TIER',
        currentTier: req.userSubscription.tier,
        requiredTier,
        redirectTo: '/pricing'
      });
    }

    next();
  };
};

export default {
  requireActiveSubscription,
  checkUsageLimit,
  requireTier
}; 