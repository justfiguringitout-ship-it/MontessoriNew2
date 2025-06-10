import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { BookOpen, KeyRound, Eye, EyeOff, CheckCircle, AlertTriangle } from 'lucide-react';

const ResetPasswordForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { resetPassword, loading, error, clearError } = useAuth();

  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const tokenFromUrl = searchParams.get('token');
    if (tokenFromUrl) {
      setToken(tokenFromUrl);
    } else {
      // Handle case where token is missing
      console.error('No reset token found in URL');
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    const result = await resetPassword(token, newPassword, confirmPassword);
    if (result.success) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter'] flex flex-col">
      <header className="bg-[#FAFAFA] shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <Link to="/" className="flex items-center gap-3">
            <BookOpen className="text-[#2E7D32]" size={32} />
            <h1 className="text-2xl font-bold text-[#2C2C2C]">Montessori Activities</h1>
          </Link>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
          {submitted ? (
            <div className="text-center">
              <CheckCircle className="mx-auto h-16 w-16 text-[#2E7D32]" />
              <h2 className="mt-6 text-2xl font-bold text-gray-900">Password Reset Successful</h2>
              <p className="mt-2 text-md text-gray-600">
                You can now sign in with your new password.
              </p>
              <button
                onClick={() => navigate('/auth/login')}
                className="mt-8 w-full bg-[#2E7D32] text-white h-12 rounded-xl font-medium text-base hover:bg-[#1B5E20] transition-all"
              >
                Go to Sign In
              </button>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <KeyRound className="mx-auto h-12 w-12 text-[#2E7D32]" />
                <h2 className="mt-6 text-3xl font-bold text-gray-900">Set a New Password</h2>
                <p className="mt-2 text-md text-gray-600">
                  Please enter and confirm your new password.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="new-password" className="block text-sm font-medium text-gray-700">
                    New Password
                  </label>
                  <div className="mt-1 relative">
                    <input
                      id="new-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full h-[52px] px-4 py-[14px] pr-12 rounded-[10px] border-[1.5px] border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)]"
                      placeholder="Enter new password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700">
                    Confirm New Password
                  </label>
                  <div className="mt-1 relative">
                    <input
                      id="confirm-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full h-[52px] px-4 py-[14px] pr-12 rounded-[10px] border-[1.5px] border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)]"
                      placeholder="Confirm new password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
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
                    disabled={loading || !token}
                    className="w-full flex justify-center items-center gap-2 bg-[#2E7D32] text-white h-12 rounded-xl font-medium text-base hover:bg-[#1B5E20] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Resetting...' : 'Reset Password'}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default ResetPasswordForm; 