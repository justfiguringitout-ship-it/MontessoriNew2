import React, { useState, useEffect } from 'react';
import { BookOpen, Brain, Sparkles } from 'lucide-react';

const statusMessages = [
  "Consulting the fun wizard...",
  "Sprinkling in laughs...",
  "Layering in learning...",
  "Making it perfect...",
  "Finalizing your magical activities..."
];

const Screen4State3GenerationProgress = () => {
  const [progress, setProgress] = useState(0);
  const [currentStatus, setCurrentStatus] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(42);
  const [showCancelModal, setShowCancelModal] = useState(false);

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          return 100;
        }
        return prev + 0.67;
      });
    }, 250);

    const statusTimer = setInterval(() => {
      setCurrentStatus(prev => (prev + 1) % statusMessages.length);
    }, 3000);

    const timeTimer = setInterval(() => {
      setTimeRemaining(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => {
      clearInterval(progressTimer);
      clearInterval(statusTimer);
      clearInterval(timeTimer);
    };
  }, []);

  // Floating particles animation component
  const FloatingParticle = ({ delay, duration, left, size }) => (
    <div
      className="absolute animate-pulse"
      style={{
        left: `${left}%`,
        animationDelay: `${delay}ms`,
        animationDuration: `${duration}ms`,
        top: '50%'
      }}
    >
      <div
        className="bg-[#E8F5E8] rounded-full opacity-60"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          animation: `float ${duration}ms ease-in-out infinite ${delay}ms`
        }}
      ></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter'] relative overflow-hidden">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium z-20">
        11
      </div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-[#E8F5E8] rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-[#F9F9F7] rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-[#E8F5E8] rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-[#F9F9F7] rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <FloatingParticle delay={0} duration={4000} left={15} size={8} />
        <FloatingParticle delay={800} duration={3500} left={25} size={6} />
        <FloatingParticle delay={1600} duration={4500} left={35} size={10} />
        <FloatingParticle delay={400} duration={3800} left={45} size={7} />
        <FloatingParticle delay={1200} duration={4200} left={55} size={9} />
        <FloatingParticle delay={2000} duration={3600} left={65} size={5} />
        <FloatingParticle delay={600} duration={4100} left={75} size={8} />
        <FloatingParticle delay={1400} duration={3900} left={85} size={6} />
      </div>
      
      {/* Header */}
      <header className="bg-[#FAFAFA] shadow-sm relative z-10">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="text-[#2E7D32]" size={32} />
              <h1 className="text-2xl font-bold text-[#2C2C2C]">Montessori Activities</h1>
            </div>
            <nav className="flex items-center gap-8">
              <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium">
                Generate Activities
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                My Collection
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Worksheets
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Account
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-8 pt-20 pb-20 relative z-10">
        <div className="text-center">
          {/* AI Thinking Illustration */}
          <div className="relative inline-block mb-12">
            <div className="relative">
              {/* Main Brain Icon */}
              <div className="w-32 h-32 bg-[#E8F5E8] rounded-full flex items-center justify-center animate-pulse">
                <Brain className="text-[#2E7D32]" size={64} />
              </div>
              
              {/* Orbiting Elements */}
              <div 
                className="absolute top-0 left-0 w-32 h-32 pointer-events-none"
                style={{
                  animation: 'spin 8s linear infinite'
                }}
              >
                <div className="absolute top-2 left-1/2 transform -translate-x-1/2">
                  <div className="w-3 h-3 bg-[#66BB6A] rounded-full animate-pulse"></div>
                </div>
                <div className="absolute top-1/2 right-2 transform -translate-y-1/2">
                  <div className="w-2 h-2 bg-[#A5D6A7] rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                </div>
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
                  <div className="w-4 h-4 bg-[#66BB6A] rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                </div>
                <div className="absolute top-1/2 left-2 transform -translate-y-1/2">
                  <div className="w-2 h-2 bg-[#A5D6A7] rounded-full animate-pulse" style={{animationDelay: '1.5s'}}></div>
                </div>
              </div>

              {/* Sparkles */}
              <div className="absolute -top-2 -right-2">
                <Sparkles className="text-[#FFA726] animate-pulse" size={20} />
              </div>
              <div className="absolute -bottom-2 -left-2">
                <Sparkles className="text-[#FFA726] animate-pulse" size={16} style={{animationDelay: '1s'}} />
              </div>
            </div>
          </div>

          {/* Status Message */}
          <div className="mb-8">
            <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] mb-4 tracking-[-0.3px]">
              Creating Your Activities
            </h1>
            <div className="h-8 flex items-center justify-center">
              <p 
                key={currentStatus}
                className="text-[18px] leading-[26px] text-[#5C5C5C] animate-in fade-in duration-500"
              >
                {statusMessages[currentStatus]}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="w-full h-4 bg-[#E8E8E8] rounded-full overflow-hidden mb-3">
              <div 
                className="h-full bg-[#2E7D32] transition-all duration-500 ease-out rounded-full"
                style={{ 
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #2E7D32 0%, #66BB6A 50%, #2E7D32 100%)',
                  backgroundSize: '200% 100%',
                  animation: progress < 100 ? 'shimmer 2s ease-in-out infinite' : 'none'
                }}
              ></div>
            </div>
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-[#2E7D32] font-medium">{Math.round(progress)}% complete</span>
              <span className="text-[#8C8C8C]">
                {timeRemaining > 0 ? `~${timeRemaining} seconds remaining` : 'Almost done!'}
              </span>
            </div>
          </div>

          {/* Steps Completed */}
          <div className="mb-12">
            <div className="flex justify-center">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#2E7D32] rounded-full"></div>
                  <span className="text-[14px] font-medium text-[#2E7D32]">What you have</span>
                </div>
                <div className="w-12 h-0.5 bg-[#2E7D32] rounded-full"></div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#2E7D32] rounded-full"></div>
                  <span className="text-[14px] font-medium text-[#2E7D32]">Customize</span>
                </div>
                <div className="w-12 h-0.5 bg-[#2E7D32] rounded-full animate-pulse"></div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#2E7D32] rounded-full animate-pulse"></div>
                  <span className="text-[14px] font-medium text-[#2E7D32]">Your activities</span>
                </div>
              </div>
            </div>
          </div>

          {/* What's Happening */}
          <div className="bg-[#F9F9F7] rounded-2xl p-6 mb-8">
            <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-4">✨ What's happening?</h3>
            <div className="space-y-3 text-left">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-[#388E3C] rounded-full flex items-center justify-center mt-0.5">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[#2C2C2C]">Analyzing Materials</p>
                  <p className="text-[12px] text-[#8C8C8C]">Matching your items with activity possibilities</p>
                </div>
              </div>
              
              <div className={`flex items-start gap-3 ${currentStatus >= 1 ? 'opacity-100' : 'opacity-50'} transition-opacity duration-500`}>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${currentStatus >= 1 ? 'bg-[#388E3C]' : 'bg-[#E8E8E8]'}`}>
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[#2C2C2C]">Applying Montessori Method</p>
                  <p className="text-[12px] text-[#8C8C8C]">Ensuring educational value and child development</p>
                </div>
              </div>
              
              <div className={`flex items-start gap-3 ${currentStatus >= 3 ? 'opacity-100' : 'opacity-50'} transition-opacity duration-500`}>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${currentStatus >= 3 ? 'bg-[#388E3C]' : 'bg-[#E8E8E8]'}`}>
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[#2C2C2C]">Personalizing Activities</p>
                  <p className="text-[12px] text-[#8C8C8C]">Customizing for your child's age and preferences</p>
                </div>
              </div>
            </div>
          </div>

          {/* Cancel Option */}
          <button
            onClick={() => setShowCancelModal(true)}
            className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-[14px] font-medium"
          >
            Cancel Generation
          </button>
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-[#1A1A1A] bg-opacity-60 flex items-center justify-center p-4 z-30">
          <div className="bg-[#FFFFFF] rounded-2xl p-6 max-w-md w-full shadow-[0_8px_32px_rgba(0,0,0,0.16)]">
            <h3 className="text-[18px] font-semibold text-[#2C2C2C] mb-3">Cancel Activity Generation?</h3>
            <p className="text-[14px] text-[#5C5C5C] mb-6">
              Your progress will be lost and you'll need to start over. Are you sure you want to cancel?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 border-2 border-[#2E7D32] text-[#2E7D32] bg-transparent h-11 rounded-xl font-medium text-base tracking-[0.2px] hover:bg-[#E8F5E8] transition-all duration-300"
              >
                Keep Generating
              </button>
              <button className="flex-1 bg-[#D32F2F] text-[#FFFFFF] h-11 rounded-xl font-medium text-base tracking-[0.2px] hover:bg-[#B71C1C] transition-all duration-300">
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Keyframes */}
      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Screen4State3GenerationProgress; 