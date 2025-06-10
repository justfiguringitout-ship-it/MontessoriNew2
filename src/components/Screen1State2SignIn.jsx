import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { BookOpen, Eye, EyeOff, Loader2 } from 'lucide-react';

const Screen1State2SignIn = () => {
  const navigate = useNavigate();
  const { login, loading, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('sarah.johnson@email.com'); // Pre-fill for demo
  const [password, setPassword] = useState('password123'); // Pre-fill for demo
  const [localErrors, setLocalErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalErrors({});
    clearError();
    
    // Basic validation
    if (!email || !password) {
      setLocalErrors({ general: 'Please fill in all fields' });
      return;
    }
    
    const result = await login(email, password);
    
    if (result.success) {
      navigate('/generate'); // Redirect to main app after login
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        2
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
            </nav>
            <div className="flex items-center gap-4">
              <p className="text-[14px] text-[#5C5C5C]">Don't have an account?</p>
              <button
                onClick={() => navigate('/auth/register')}
                className="bg-[#2E7D32] text-white px-4 py-2 rounded-lg text-base font-medium hover:bg-[#1B5E20] transition-all"
              >
                Register Now
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8 pt-16 pb-20">
        {/* Demo Notice */}
        <div className="max-w-md mx-auto mb-6">
          <div className="bg-[#D4EDDA] border border-[#C3E6CB] rounded-lg p-4 text-center">
            <p className="text-[#155724] text-sm font-medium">
              ✅ Live Authentication - Backend Connected!
            </p>
            <p className="text-[#155724] text-xs mt-1">
              Demo credentials pre-filled. Click "Sign In" to test real authentication.
            </p>
          </div>
        </div>

        {/* Error Display */}
        {(error || localErrors.general) && (
          <div className="max-w-md mx-auto mb-6">
            <div className="bg-[#F8D7DA] border border-[#F5C6CB] rounded-lg p-4 text-center">
              <p className="text-[#721C24] text-sm font-medium">
                {error || localErrors.general}
              </p>
            </div>
          </div>
        )}
        
        <div className="max-w-md mx-auto">
          {/* Sign In Form Container */}
          <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_4px_16px_rgba(46,125,50,0.12)] border-2 border-[#E8F5E8]">
            <h2 className="text-[26px] leading-[32px] font-semibold text-[#2E7D32] mb-2 tracking-[-0.2px]">
              Welcome Back
            </h2>
            <p className="text-[16px] leading-[24px] text-[#5C5C5C] mb-8">
              Sign in to continue your Montessori journey
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-[14px] leading-[20px] font-medium text-[#2C2C2C] mb-2 tracking-[0.3px]">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full h-[52px] px-4 py-[14px] rounded-[10px] border-[1.5px] ${
                    localErrors.email 
                      ? 'border-[#D32F2F] focus:border-[#D32F2F] focus:shadow-[0_0_0_3px_rgba(211,47,47,0.1)]' 
                      : 'border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)]'
                  } bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none`}
                  placeholder="Enter your email"
                />
                {localErrors.email && (
                  <p className="text-[#D32F2F] text-[14px] leading-[20px] mt-1">{localErrors.email}</p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-[14px] leading-[20px] font-medium text-[#2C2C2C] mb-2 tracking-[0.3px]">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full h-[52px] px-4 py-[14px] pr-12 rounded-[10px] border-[1.5px] ${
                      localErrors.password 
                        ? 'border-[#D32F2F] focus:border-[#D32F2F] focus:shadow-[0_0_0_3px_rgba(211,47,47,0.1)]' 
                        : 'border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)]'
                    } bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none`}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#8C8C8C] hover:text-[#2E7D32] transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {localErrors.password && (
                  <p className="text-[#D32F2F] text-[14px] leading-[20px] mt-1">{localErrors.password}</p>
                )}
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#2E7D32] text-[#FAFAFA] h-12 rounded-xl font-medium text-base tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Signing In...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>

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
                Sign in with Google
              </button>

              {/* Secondary Actions */}
              <div className="space-y-3 text-center">
                <button
                  type="button"
                  className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium tracking-[0.2px]"
                >
                  Forgot Password?
                </button>
                <div className="text-[#5C5C5C] text-[14px]">
                  Don't have an account?{' '}
                  <button 
                    onClick={() => navigate('/auth/register')}
                    className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors font-medium"
                  >
                    Create Account
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between mt-6">
                <div className="text-sm">
                  <Link to="/auth/forgot-password" 
                     className="font-medium text-[#66BB6A] hover:text-[#2E7D32] transition-colors">
                    Forgot your password?
                  </Link>
                </div>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen1State2SignIn; 