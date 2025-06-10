import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { BookOpen, Mail, Send, CheckCircle, AlertTriangle } from 'lucide-react';

const ForgotPasswordForm = () => {
  const navigate = useNavigate();
  const { forgotPassword, loading, error, clearError } = useAuth();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    const result = await forgotPassword(email);
    if (result.success) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter'] flex flex-col">
      <header className="bg-[#FAFAFA] shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <BookOpen className="text-[#2E7D32]" size={32} />
              <h1 className="text-2xl font-bold text-[#2C2C2C]">Montessori Activities</h1>
            </Link>
            <nav className="flex items-center gap-8">
              <Link to="/auth/login" className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium">
                Sign In
              </Link>
              <Link to="/auth/register" className="bg-[#2E7D32] text-white px-4 py-2 rounded-lg text-base font-medium hover:bg-[#1B5E20] transition-all">
                Register
              </Link>
            </nav>
          </div>
        </div>
      </header>
      
      <main className="flex-grow flex items-center justify-center">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
          
          {submitted ? (
            <div className="text-center">
              <CheckCircle className="mx-auto h-16 w-16 text-[#2E7D32]" />
              <h2 className="mt-6 text-2xl font-bold text-gray-900">Check your email</h2>
              <p className="mt-2 text-md text-gray-600">
                If an account with that email exists, we have sent a password reset link.
              </p>
              <button
                onClick={() => navigate('/auth/login')}
                className="mt-8 w-full bg-[#2E7D32] text-white h-12 rounded-xl font-medium text-base hover:bg-[#1B5E20] transition-all"
              >
                Back to Sign In
              </button>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <Mail className="mx-auto h-12 w-12 text-[#2E7D32]" />
                <h2 className="mt-6 text-3xl font-bold text-gray-900">Forgot Password?</h2>
                <p className="mt-2 text-md text-gray-600">
                  No worries, we'll send you reset instructions.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email Address
                  </label>
                  <div className="mt-1">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-[52px] px-4 py-[14px] rounded-[10px] border-[1.5px] border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                {error && (
                  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <strong className="font-bold"><AlertTriangle className="inline-block mr-2" /></strong>
                    <span className="block sm:inline">{error}</span>
                  </div>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center items-center gap-2 bg-[#2E7D32] text-white h-12 rounded-xl font-medium text-base hover:bg-[#1B5E20] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Sending...' : 'Send Reset Link'}
                    {!loading && <Send size={18} />}
                  </button>
                </div>
              </form>

              <div className="mt-6 text-center">
                <Link to="/auth/login" className="text-sm font-medium text-[#66BB6A] hover:text-[#2E7D32]">
                  Back to Sign In
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default ForgotPasswordForm; 