import React from 'react';
import { useSubscription } from '../../hooks/useSubscription';
import { Link } from 'react-router-dom';

const SubscriptionGate = ({ 
  children, 
  requiredTier = 'free',
  showUpgradePrompt = true,
  blockContent = true 
}) => {
  const { subscription, loading: subLoading } = useSubscription();

  const tierLevels = {
    'free': 0,
    'premium': 1,
    'ultra_premium': 2
  };

  const loading = subLoading;

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const userTierLevel = tierLevels[subscription?.tier] || 0;
  const requiredTierLevel = tierLevels[requiredTier] || 0;
  const hasAccess = userTierLevel >= requiredTierLevel;

  // Check usage limits for generation features
  const isUsageLimited = subscription?.usageRemaining === 0 && subscription?.tier !== 'ultra_premium';

  if (!hasAccess || isUsageLimited) {
    if (!showUpgradePrompt) {
      return null;
    }

    return (
      <div className="bg-gradient-to-r from-blue-50 to-indigo-100 border border-blue-200 rounded-lg p-6 m-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {isUsageLimited ? 'Usage Limit Reached' : `${requiredTier} Subscription Required`}
            </h3>
            
            <p className="text-gray-600 mb-4">
              {isUsageLimited 
                ? `You've used all ${subscription?.limit || 0} generations this month. Upgrade to continue creating amazing content!`
                : `This feature requires a ${requiredTier} subscription to access.`
              }
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {/* Free Tier */}
              <div className={`border rounded-lg p-4 ${subscription?.tier === 'free' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
                <div className="text-center">
                  <h4 className="font-semibold text-gray-900">Free</h4>
                  <p className="text-2xl font-bold text-gray-900 mt-2">$0</p>
                  <p className="text-sm text-gray-600">per month</p>
                  <ul className="mt-4 space-y-2 text-sm text-gray-600">
                    <li>✓ 3 generations/month</li>
                    <li>✓ Basic activities</li>
                    <li>✓ Community content</li>
                  </ul>
                  {subscription?.tier === 'free' && (
                    <span className="inline-block mt-3 px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      Current Plan
                    </span>
                  )}
                </div>
              </div>

              {/* Premium Tier */}
              <div className={`border rounded-lg p-4 ${subscription?.tier === 'premium' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
                <div className="text-center">
                  <h4 className="font-semibold text-gray-900">Premium</h4>
                  <p className="text-2xl font-bold text-gray-900 mt-2">$9.99</p>
                  <p className="text-sm text-gray-600">per month</p>
                  <ul className="mt-4 space-y-2 text-sm text-gray-600">
                    <li>✓ 10 generations/month</li>
                    <li>✓ All activity types</li>
                    <li>✓ PDF worksheets</li>
                    <li>✓ Priority support</li>
                  </ul>
                  {subscription?.tier === 'premium' ? (
                    <span className="inline-block mt-3 px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      Current Plan
                    </span>
                  ) : (
                    <Link
                      to="/subscription/checkout?tier=premium"
                      className="inline-block mt-3 w-full bg-blue-600 text-white text-sm font-medium py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Upgrade to Premium
                    </Link>
                  )}
                </div>
              </div>

              {/* Ultra Premium Tier */}
              <div className={`border rounded-lg p-4 ${subscription?.tier === 'ultra_premium' ? 'border-purple-500 bg-purple-50' : 'border-gray-200'}`}>
                <div className="text-center">
                  <h4 className="font-semibold text-gray-900">Ultra Premium</h4>
                  <p className="text-2xl font-bold text-gray-900 mt-2">$19.99</p>
                  <p className="text-sm text-gray-600">per month</p>
                  <ul className="mt-4 space-y-2 text-sm text-gray-600">
                    <li>✓ Unlimited generations</li>
                    <li>✓ Advanced AI features</li>
                    <li>✓ Custom branding</li>
                    <li>✓ Admin dashboard</li>
                  </ul>
                  {subscription?.tier === 'ultra_premium' ? (
                    <span className="inline-block mt-3 px-3 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                      Current Plan
                    </span>
                  ) : (
                    <Link
                      to="/subscription/checkout?tier=ultra_premium"
                      className="inline-block mt-3 w-full bg-purple-600 text-white text-sm font-medium py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors"
                    >
                      Upgrade to Ultra
                    </Link>
                  )}
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <Link
                to="/subscription"
                className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                View All Plans
              </Link>
              
              {subscription?.tier !== 'free' && (
                <Link
                  to="/subscription/manage"
                  className="flex-1 bg-gray-200 text-gray-800 text-center py-2 px-4 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  Manage Subscription
                </Link>
              )}
            </div>
          </div>
        </div>

        {!blockContent && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-3">
              Preview mode - upgrade to unlock full features
            </p>
            {children}
          </div>
        )}
      </div>
    );
  }

  return children;
};

export default SubscriptionGate;