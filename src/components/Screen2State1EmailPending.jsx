import React, { useState, useEffect } from 'react';
import { BookOpen, Mail, RefreshCw, HelpCircle } from 'lucide-react';

const Screen2State1EmailPending = () => {
  const [resendCountdown, setResendCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setResendCountdown(prev => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleResend = () => {
    setResendCountdown(60);
    setCanResend(false);
    // Restart countdown
    const timer = setInterval(() => {
      setResendCountdown(prev => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        4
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
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                About
              </button>
              <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium">
                Sign In
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-8 pt-20 pb-20">
        <div className="text-center">
          {/* Email Icon with Pulse Animation */}
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-[#66BB6A] rounded-full opacity-20 animate-ping"></div>
            <div className="relative bg-[#E8F5E8] w-24 h-24 rounded-full flex items-center justify-center">
              <Mail className="text-[#66BB6A]" size={48} />
            </div>
          </div>

          {/* Main Message */}
          <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] mb-6 tracking-[-0.3px]">
            Check Your Email
          </h1>
          
          <p className="text-[18px] leading-[26px] text-[#5C5C5C] mb-4 max-w-lg mx-auto">
            We've sent a verification link to <strong className="text-[#2E7D32]">sarah.johnson@email.com</strong>
          </p>
          
          <p className="text-[16px] leading-[24px] text-[#5C5C5C] mb-12 max-w-lg mx-auto">
            Click the link in your email to verify your account and start creating magical Montessori activities.
          </p>

          {/* Action Buttons */}
          <div className="space-y-4 mb-12">
            <button
              onClick={handleResend}
              disabled={!canResend}
              className={`w-full max-w-sm mx-auto block h-11 px-4 rounded-[10px] font-medium text-base tracking-[0.2px] transition-all duration-300 ${
                canResend
                  ? 'bg-[#E8F5E8] text-[#2E7D32] hover:bg-[#A5D6A7] cursor-pointer'
                  : 'bg-[#F5F6F4] text-[#8C8C8C] cursor-not-allowed'
              }`}
            >
              {canResend ? (
                <span className="flex items-center justify-center gap-2">
                  <RefreshCw size={16} />
                  Resend Verification Email
                </span>
              ) : (
                `Resend in ${resendCountdown}s`
              )}
            </button>
            
            <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium tracking-[0.2px] flex items-center justify-center gap-2 mx-auto">
              <HelpCircle size={16} />
              Need help?
            </button>
          </div>

          {/* Additional Instructions */}
          <div className="bg-[#F9F9F7] rounded-2xl p-6 text-left max-w-lg mx-auto">
            <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-3">
              Didn't receive the email?
            </h3>
            <ul className="space-y-2 text-[14px] text-[#5C5C5C]">
              <li className="flex items-start gap-2">
                <span className="text-[#66BB6A] mt-0.5">•</span>
                Check your spam or junk folder
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#66BB6A] mt-0.5">•</span>
                Make sure you entered the correct email address
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#66BB6A] mt-0.5">•</span>
                Wait a few minutes for the email to arrive
              </li>
            </ul>
          </div>

          {/* Background Pattern */}
          <div className="absolute inset-0 -z-10 opacity-5">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-[#E8F5E8] rounded-full"></div>
            <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-[#F9F9F7] rounded-full"></div>
            <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-[#E8F5E8] rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen2State1EmailPending; 