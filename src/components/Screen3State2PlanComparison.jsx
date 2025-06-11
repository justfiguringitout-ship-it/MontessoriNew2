import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, X, Check, Crown, Star } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { subscriptionAPI } from '../lib/api';

const Screen3State2PlanComparison = ({ onClose, isOpen = true }) => {
  const [selectedPlan, setSelectedPlan] = useState('premium');
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      navigate('/auth/login');
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const handleUpgrade = async (planId) => {
    if (!user) {
      console.error("User is not authenticated. Cannot upgrade.");
      alert("You must be logged in to upgrade your plan.");
      return;
    }
    
    setIsLoading(true);
    
    try {
      const response = await subscriptionAPI.createCheckoutSession({ planId });
      
      if (response.data.url) {
        // Redirect to Stripe Checkout
        window.location.href = response.data.url;
      } else {
        throw new Error('Could not retrieve checkout URL.');
      }
      
    } catch (error) {
      console.error("Failed to create checkout session:", error);
      const errorMessage = error.response?.data?.error || "An unexpected error occurred. Please try again.";
      alert(`Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: '/month',
      icon: <Check className="text-[#388E3C]" size={24} />,
      features: [
        { name: '5 activities per month', included: true },
        { name: 'Basic worksheets', included: true },
        { name: 'Community support', included: true },
        { name: 'Advanced customization', included: false },
        { name: 'Priority support', included: false },
        { name: 'Premium worksheets', included: false },
        { name: '1-on-1 support', included: false },
        { name: 'Early access features', included: false },
        { name: 'Custom templates', included: false }
      ],
      buttonText: 'Current Plan',
      buttonStyle: 'gentle',
      current: true
    },
    {
      id: 'starter',
      name: 'Starter',
      price: '$9',
      period: '/month',
      icon: <Star className="text-[#FFA726]" size={24} />,
      features: [
        { name: '8 activities per month', included: true },
        { name: 'All worksheet types', included: true },
        { name: 'Priority support', included: true },
        { name: 'Advanced customization', included: true },
        { name: 'Community support', included: true },
        { name: 'Premium worksheets', included: false },
        { name: '1-on-1 support', included: false },
        { name: 'Early access features', included: false },
        { name: 'Custom templates', included: false }
      ],
      buttonText: 'Upgrade to Starter',
      buttonStyle: 'primary',
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$19',
      period: '/month',
      icon: <Crown className="text-[#D84315]" size={24} />,
      features: [
        { name: 'Unlimited activities', included: true },
        { name: 'Premium worksheets', included: true },
        { name: '1-on-1 support', included: true },
        { name: 'Early access features', included: true },
        { name: 'Custom templates', included: true },
        { name: 'All worksheet types', included: true },
        { name: 'Priority support', included: true },
        { name: 'Advanced customization', included: true },
        { name: 'Community support', included: true }
      ],
      buttonText: 'Upgrade to Premium',
      buttonStyle: 'primary'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter'] relative">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium z-30">
        7
      </div>
      
      {/* Header */}
      <header className="bg-[#FAFAFA] shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="text-[#2E7D32]" size={32} />
              <h1 className="text-2xl font-bold text-[#2C2C2C]">Montessori Activities</h1>
            </div>
            <nav className="flex items-center gap-8">
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Activities
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Worksheets
              </button>
              <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium">
                Subscription
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Account
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Background Content (dimmed) */}
      <div className="max-w-6xl mx-auto px-8 pt-12 pb-20 opacity-30">
        <div className="mb-8">
          <nav className="text-[14px] text-[#8C8C8C] mb-2">
            <span>Dashboard</span> <span className="mx-2">›</span> <span className="text-[#2E7D32]">Subscription & Usage</span>
          </nav>
          <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] tracking-[-0.3px]">
            Subscription & Usage
          </h1>
        </div>
        <div className="bg-[#FFFFFF] rounded-2xl p-6 h-64 border border-[#E8E8E8]"></div>
      </div>

      {/* Modal Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-[#1A1A1A] bg-opacity-60 flex items-center justify-center p-4 z-20"
          onClick={handleBackdropClick}
        >
          {/* Modal Container */}
          <div className="bg-[#FFFFFF] rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-[0_8px_32px_rgba(0,0,0,0.16)]">
            {/* Modal Header */}
            <div className="p-6 border-b border-[#E8E8E8] flex items-center justify-between">
              <div>
                <h2 className="text-[26px] leading-[32px] font-semibold text-[#2E7D32] tracking-[-0.2px]">
                  Choose Your Plan
                </h2>
                <p className="text-[16px] text-[#5C5C5C] mt-1">
                  Upgrade your subscription to unlock more features
                </p>
              </div>
              <button 
                onClick={handleClose}
                className="text-[#8C8C8C] hover:text-[#2C2C2C] transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Plan Comparison */}
            <div className="p-6">
              <div className="grid md:grid-cols-3 gap-6">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`relative rounded-2xl p-6 border-2 transition-all duration-250 ${
                      plan.current 
                        ? 'bg-[#E8F5E8] border-[#E8F5E8]' 
                        : selectedPlan === plan.id
                        ? 'bg-[#FFFFFF] border-[#2E7D32] shadow-[0_4px_16px_rgba(46,125,50,0.12)]'
                        : 'bg-[#FFFFFF] border-[#E8E8E8] hover:border-[#A5D6A7]'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#FFA726] text-white px-4 py-1 rounded-full text-[12px] font-medium">
                        Most Popular
                      </div>
                    )}

                    {plan.current && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#2E7D32] text-white px-4 py-1 rounded-full text-[12px] font-medium">
                        Current Plan
                      </div>
                    )}

                    {/* Plan Header */}
                    <div className="text-center mb-6">
                      <div className="flex justify-center mb-3">
                        {plan.icon}
                      </div>
                      <h3 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-2">
                        {plan.name}
                      </h3>
                      <div className="flex items-baseline justify-center gap-1">
                        <span className="text-[32px] font-bold text-[#2E7D32]">{plan.price}</span>
                        <span className="text-[16px] text-[#8C8C8C]">{plan.period}</span>
                      </div>
                    </div>

                    {/* Features List */}
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-3">
                          {feature.included ? (
                            <Check className="text-[#388E3C] flex-shrink-0" size={16} />
                          ) : (
                            <div className="w-4 h-4 rounded-full border-2 border-[#E8E8E8] flex-shrink-0"></div>
                          )}
                          <span className={`text-[14px] ${
                            feature.included ? 'text-[#2C2C2C]' : 'text-[#8C8C8C]'
                          }`}>
                            {feature.name}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Plan Button */}
                    <button
                      onClick={() => !plan.current && handleUpgrade(plan.id)}
                      disabled={plan.current || isLoading}
                      className={`w-full h-12 rounded-xl font-medium text-base tracking-[0.2px] transition-all duration-300 flex items-center justify-center ${
                        plan.current
                          ? 'bg-[#E8F5E8] text-[#2E7D32] cursor-default'
                          : plan.buttonStyle === 'primary'
                          ? 'bg-[#2E7D32] text-[#FAFAFA] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)]'
                          : 'bg-[#E8F5E8] text-[#2E7D32] hover:bg-[#A5D6A7]'
                      } ${isLoading && !plan.current ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                      {isLoading && !plan.current ? 'Processing...' : plan.buttonText}
                    </button>
                  </div>
                ))}
              </div>

              {/* Security Info */}
              <div className="mt-8 text-center">
                <div className="flex items-center justify-center gap-2 text-[14px] text-[#8C8C8C]">
                  <div className="w-4 h-4 bg-[#E8F5E8] rounded flex items-center justify-center">
                    <div className="w-2 h-2 bg-[#2E7D32] rounded-full"></div>
                  </div>
                  Secured by Stripe • Cancel anytime • 30-day money-back guarantee
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Screen3State2PlanComparison; 