import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { BookOpen, Eye, EyeOff, Check, Crown, Star } from 'lucide-react';

const Screen1State3Registration = () => {
  const navigate = useNavigate();
  const { register, loading, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    termsAccepted: false
  });
  const [selectedTier, setSelectedTier] = useState('premium');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [localErrors, setLocalErrors] = useState({});

  const handleSubmit = async () => {
    setLocalErrors({});
    clearError();
    
    // Validation
    if (!formData.email || !formData.password || !formData.confirmPassword) {
      setLocalErrors({ general: 'Please fill in all fields' });
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setLocalErrors({ confirmPassword: 'Passwords do not match' });
      return;
    }
    
    if (!formData.termsAccepted) {
      setLocalErrors({ terms: 'Please accept the terms and conditions' });
      return;
    }
    
    const result = await register(formData.email, formData.password, formData.confirmPassword);
    
    if (result.success) {
      navigate('/auth/verify-pending');
    }
  };

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    return strength;
  };

  const handlePasswordChange = (password) => {
    setFormData(prev => ({ ...prev, password }));
    setPasswordStrength(calculatePasswordStrength(password));
  };

  const subscriptionTiers = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: '/month',
      features: ['5 activities per month', 'Basic worksheets', 'Community support'],
      icon: <Check className="text-[#388E3C]" size={20} />
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$9.99',
      period: '/month',
      features: ['50 activities per month', 'All worksheet types', 'Priority support', 'Advanced customization'],
      icon: <Star className="text-[#FFA726]" size={20} />,
      popular: true
    },
    {
      id: 'ultra',
      name: 'Ultra Premium',
      price: '$19.99',
      period: '/month',
      features: ['Unlimited activities', 'Premium worksheets', '1-on-1 support', 'Early access features', 'Custom templates'],
      icon: <Crown className="text-[#D84315]" size={20} />
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        3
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
              <button onClick={() => navigate('/about')} className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                About
              </button>
              <button onClick={() => navigate('/generators')} className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Worksheets
              </button>
              <button onClick={() => navigate('/subscription/plans')} className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Pricing
              </button>
              <button onClick={() => navigate('/auth/login')} className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium">
                Sign In
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 pt-12 pb-20">
        {/* Progress Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#2E7D32] rounded-full"></div>
            <div className="w-8 h-1 bg-[#2E7D32] rounded-full"></div>
            <div className="w-2 h-2 bg-[#A5D6A7] rounded-full"></div>
            <div className="w-8 h-1 bg-[#E8E8E8] rounded-full"></div>
            <div className="w-2 h-2 bg-[#E8E8E8] rounded-full"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Registration Form */}
          <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_4px_16px_rgba(46,125,50,0.12)] border-2 border-[#E8F5E8]">
            <h2 className="text-[26px] leading-[32px] font-semibold text-[#2E7D32] mb-2 tracking-[-0.2px]">
              Create Your Account
            </h2>
            <p className="text-[16px] leading-[24px] text-[#5C5C5C] mb-8">
              Join thousands of parents creating magical learning moments
            </p>

            <form className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="reg-email" className="block text-[14px] leading-[20px] font-medium text-[#2C2C2C] mb-2 tracking-[0.3px]">
                  Email Address
                </label>
                <input
                  type="email"
                  id="reg-email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full h-[52px] px-4 py-[14px] rounded-[10px] border-[1.5px] border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none"
                  placeholder="Enter your email"
                />
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="reg-password" className="block text-[14px] leading-[20px] font-medium text-[#2C2C2C] mb-2 tracking-[0.3px]">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="reg-password"
                    value={formData.password}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                    className="w-full h-[52px] px-4 py-[14px] pr-12 rounded-[10px] border-[1.5px] border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none"
                    placeholder="Create a password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#8C8C8C] hover:text-[#2E7D32] transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {/* Password Strength Indicator */}
                <div className="mt-2">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex-1 h-1 bg-[#E8E8E8] rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${
                          passwordStrength >= 75 ? 'bg-[#388E3C]' : 
                          passwordStrength >= 50 ? 'bg-[#FFA726]' : 
                          passwordStrength >= 25 ? 'bg-[#FF8F00]' : 'bg-[#D32F2F]'
                        }`}
                        style={{ width: `${passwordStrength}%` }}
                      ></div>
                    </div>
                    <span className="text-[12px] text-[#8C8C8C]">
                      {passwordStrength >= 75 ? 'Strong' : 
                       passwordStrength >= 50 ? 'Good' : 
                       passwordStrength >= 25 ? 'Fair' : 'Weak'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Confirm Password Field */}
              <div>
                <label htmlFor="confirm-password" className="block text-[14px] leading-[20px] font-medium text-[#2C2C2C] mb-2 tracking-[0.3px]">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirm-password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    className="w-full h-[52px] px-4 py-[14px] pr-12 rounded-[10px] border-[1.5px] border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none"
                    placeholder="Confirm your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#8C8C8C] hover:text-[#2E7D32] transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Terms Acceptance */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="terms"
                  checked={formData.termsAccepted}
                  onChange={(e) => setFormData(prev => ({ ...prev, termsAccepted: e.target.checked }))}
                  className="mt-1 w-4 h-4 text-[#2E7D32] border-[#CCCCCC] rounded focus:ring-[#2E7D32]"
                />
                <label htmlFor="terms" className="text-[14px] leading-[20px] text-[#5C5C5C]">
                  I agree to the <span className="text-[#66BB6A] hover:text-[#2E7D32] cursor-pointer">Terms of Service</span> and <span className="text-[#66BB6A] hover:text-[#2E7D32] cursor-pointer">Privacy Policy</span>
                </label>
              </div>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#CCCCCC]" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-3 bg-[#FFFFFF] text-[#8C8C8C] text-[14px]">Or continue with</span>
                </div>
              </div>

              {/* Google OAuth Button */}
              <button
                type="button"
                onClick={() => window.location.href = 'http://localhost:5000/api/auth/google'}
                className="w-full bg-[#FFFFFF] text-[#2C2C2C] h-12 rounded-xl font-medium text-base tracking-[0.2px] border-[1.5px] border-[#CCCCCC] hover:bg-[#F8F9F8] hover:border-[#2E7D32] transition-all duration-300 flex items-center justify-center gap-3"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Sign up with Google
              </button>

              <div className="text-center text-[14px] text-[#5C5C5C]">
                Already have an account?{' '}
                <button 
                  onClick={() => navigate('/auth/login')}
                  className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors font-medium"
                >
                  Sign in here
                </button>
              </div>
            </form>
          </div>

          {/* Subscription Tiers */}
          <div>
            <h3 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-6 tracking-[-0.1px]">
              Choose Your Plan
            </h3>
            <div className="space-y-4">
              {subscriptionTiers.map((tier) => (
                <div
                  key={tier.id}
                  onClick={() => setSelectedTier(tier.id)}
                  className={`relative bg-[#F5F6F4] rounded-2xl p-5 cursor-pointer transition-all duration-250 hover:scale-[1.02] hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] ${
                    selectedTier === tier.id 
                      ? 'bg-[#FFFFFF] shadow-[0_4px_16px_rgba(46,125,50,0.12)] border-2 border-[#E8F5E8]' 
                      : 'border border-[#E8E8E8]'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-[#FFA726] text-white px-3 py-1 rounded-full text-[12px] font-medium">
                      Most Popular
                    </div>
                  )}
                  
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {tier.icon}
                      <div>
                        <h4 className="text-[18px] leading-[24px] font-medium text-[#2C2C2C]">{tier.name}</h4>
                        <div className="flex items-baseline gap-1">
                          <span className="text-[24px] font-bold text-[#2E7D32]">{tier.price}</span>
                          <span className="text-[14px] text-[#8C8C8C]">{tier.period}</span>
                        </div>
                      </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      selectedTier === tier.id 
                        ? 'border-[#2E7D32] bg-[#2E7D32]' 
                        : 'border-[#CCCCCC]'
                    }`}>
                      {selectedTier === tier.id && <Check className="text-white" size={12} />}
                    </div>
                  </div>
                  
                  <ul className="space-y-2">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-[14px] text-[#5C5C5C]">
                        <Check className="text-[#388E3C]" size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Error Display */}
            {(error || localErrors.general || localErrors.terms) && (
              <div className="mt-4 bg-[#F8D7DA] border border-[#F5C6CB] rounded-lg p-3 text-center">
                <p className="text-[#721C24] text-sm font-medium">
                  {error || localErrors.general || localErrors.terms}
                </p>
              </div>
            )}

            {/* Create Account Button */}
            <button 
              onClick={handleSubmit}
              disabled={loading}
              className="w-full mt-8 bg-[#2E7D32] text-[#FAFAFA] h-12 rounded-xl font-medium text-base tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Account...' : 'Create Account & Continue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen1State3Registration; 