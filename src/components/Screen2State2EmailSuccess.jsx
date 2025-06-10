import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle, ArrowRight } from 'lucide-react';

const Screen2State2EmailSuccess = () => {
  const [countdown, setCountdown] = useState(3);
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Hide confetti after animation
    const confettiTimer = setTimeout(() => {
      setShowConfetti(false);
    }, 2000);

    return () => {
      clearInterval(timer);
      clearTimeout(confettiTimer);
    };
  }, []);

  // Confetti particles component
  const ConfettiParticle = ({ delay, left, size, color }) => (
    <div
      className="absolute animate-bounce"
      style={{
        left: `${left}%`,
        animationDelay: `${delay}ms`,
        animationDuration: '2s',
        animationIterationCount: '3'
      }}
    >
      <div
        className={`w-${size} h-${size} ${color} rounded-full opacity-80`}
        style={{
          width: `${size}px`,
          height: `${size}px`
        }}
      ></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter'] relative overflow-hidden">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium z-20">
        5
      </div>
      
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none z-10">
          <ConfettiParticle delay={0} left={10} size={6} color="bg-[#66BB6A]" />
          <ConfettiParticle delay={200} left={20} size={4} color="bg-[#FFA726]" />
          <ConfettiParticle delay={400} left={30} size={8} color="bg-[#66BB6A]" />
          <ConfettiParticle delay={100} left={40} size={5} color="bg-[#A5D6A7]" />
          <ConfettiParticle delay={300} left={50} size={6} color="bg-[#FFA726]" />
          <ConfettiParticle delay={500} left={60} size={4} color="bg-[#66BB6A]" />
          <ConfettiParticle delay={150} left={70} size={7} color="bg-[#A5D6A7]" />
          <ConfettiParticle delay={350} left={80} size={5} color="bg-[#FFA726]" />
          <ConfettiParticle delay={250} left={90} size={6} color="bg-[#66BB6A]" />
        </div>
      )}
      
      {/* Header */}
      <header className="bg-[#FAFAFA] shadow-sm relative z-10">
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
                Dashboard
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-8 pt-20 pb-20 relative z-10">
        <div className="text-center">
          {/* Success Icon with Bounce Animation */}
          <div className="relative inline-block mb-8">
            <div className="bg-[#E8F5E8] w-24 h-24 rounded-full flex items-center justify-center animate-bounce">
              <CheckCircle className="text-[#388E3C]" size={48} />
            </div>
          </div>

          {/* Success Message */}
          <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] mb-6 tracking-[-0.3px]">
            Welcome to Montessori Activities!
          </h1>
          
          <p className="text-[18px] leading-[26px] text-[#5C5C5C] mb-4 max-w-lg mx-auto">
            Your email has been successfully verified. You're all set to start creating amazing learning experiences!
          </p>
          
          <p className="text-[16px] leading-[24px] text-[#5C5C5C] mb-12 max-w-lg mx-auto">
            Get ready to transform your home into a magical Montessori learning environment.
          </p>

          {/* Auto-redirect Message */}
          {countdown > 0 && (
            <div className="bg-[#E8F5E8] rounded-2xl p-4 mb-8 max-w-md mx-auto">
              <p className="text-[14px] leading-[20px] text-[#2E7D32]">
                Redirecting to your dashboard in {countdown} second{countdown !== 1 ? 's' : ''}...
              </p>
            </div>
          )}

          {/* Continue Button */}
          <div className="space-y-4">
            <button className="bg-[#2E7D32] text-[#FAFAFA] h-12 px-8 rounded-xl font-medium text-base tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300 flex items-center justify-center gap-2 mx-auto">
              Continue to Dashboard
              <ArrowRight size={20} />
            </button>
          </div>

          {/* Welcome Features */}
          <div className="mt-16 grid md:grid-cols-3 gap-6 text-left">
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="bg-[#E8F5E8] w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <span className="text-[#2E7D32] text-2xl">🎯</span>
              </div>
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-2">
                Start Creating
              </h3>
              <p className="text-[14px] text-[#5C5C5C]">
                Generate your first activity using items you already have at home
              </p>
            </div>

            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="bg-[#E8F5E8] w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <span className="text-[#2E7D32] text-2xl">📋</span>
              </div>
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-2">
                Print Worksheets
              </h3>
              <p className="text-[14px] text-[#5C5C5C]">
                Create beautiful, customized worksheets for any learning goal
              </p>
            </div>

            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="bg-[#E8F5E8] w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <span className="text-[#2E7D32] text-2xl">👥</span>
              </div>
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-2">
                Join Community
              </h3>
              <p className="text-[14px] text-[#5C5C5C]">
                Connect with other parents and share your Montessori journey
              </p>
            </div>
          </div>

          {/* Background Pattern */}
          <div className="absolute inset-0 -z-10 opacity-5">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-[#E8F5E8] rounded-full"></div>
            <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-[#F9F9F7] rounded-full"></div>
            <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-[#E8F5E8] rounded-full"></div>
            <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-[#F9F9F7] rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen2State2EmailSuccess; 