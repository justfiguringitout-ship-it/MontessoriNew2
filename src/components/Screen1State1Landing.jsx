import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users, Sparkles, Eye } from 'lucide-react';

const Screen1State1Landing = ({ setShowRouted }) => {
  const navigate = useNavigate();

  const handleSignIn = () => {
    // ... existing code ...
  };

  const handleRegister = () => {
    // ... existing code ...
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        1
      </div>
      
      {/* Showcase Toggle */}
      {setShowRouted && (
        <div className="absolute top-4 right-4">
          <button
            onClick={() => setShowRouted(false)}
            className="bg-[#66BB6A] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#2E7D32] transition-colors flex items-center gap-2"
          >
            <Eye size={16} />
            View All Screens
          </button>
        </div>
      )}
      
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
              <button
                onClick={handleSignIn}
                className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium"
              >
                Sign In
              </button>
              <button
                onClick={handleRegister}
                className="bg-[#2E7D32] text-white px-4 py-2 rounded-lg text-base font-medium hover:bg-[#1B5E20] transition-all"
              >
                Get Started - It's Free
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-8 pt-16 pb-20">
        <div className="text-center mb-16">
          <h2 className="text-[36px] leading-[44px] font-bold text-[#2C2C2C] mb-6 tracking-[-0.5px]">
            Discover Montessori Magic at Home
          </h2>
          <p className="text-[18px] leading-[26px] text-[#5C5C5C] max-w-3xl mx-auto mb-12">
            Transform everyday household items into engaging learning experiences. Generate personalized activities, 
            create beautiful worksheets, and bring the Montessori method to your home with confidence.
          </p>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button 
              onClick={() => navigate('/auth/register')}
              className="bg-[#2E7D32] text-[#FAFAFA] h-12 px-5 rounded-xl font-medium text-base tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300"
            >
              Get Started Free
            </button>
            <button 
              onClick={() => navigate('/auth/login')}
              className="border-2 border-[#2E7D32] text-[#2E7D32] bg-transparent h-12 px-5 rounded-xl font-medium text-base tracking-[0.2px] hover:bg-[#E8F5E8] transition-all duration-300"
            >
              Sign In
            </button>
          </div>
        </div>

        {/* Value Proposition Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] hover:shadow-[0_4px_16px_rgba(46,125,50,0.12)] hover:scale-[1.02] transition-all duration-300">
            <div className="bg-[#E8F5E8] w-16 h-16 rounded-xl flex items-center justify-center mb-5">
              <Sparkles className="text-[#2E7D32]" size={32} />
            </div>
            <h3 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-3 tracking-[-0.1px]">
              Activity Generator
            </h3>
            <p className="text-[16px] leading-[24px] text-[#5C5C5C]">
              Enter items you have at home and get instant Montessori-inspired activities tailored to your child's age and interests.
            </p>
          </div>

          <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] hover:shadow-[0_4px_16px_rgba(46,125,50,0.12)] hover:scale-[1.02] transition-all duration-300">
            <div className="bg-[#E8F5E8] w-16 h-16 rounded-xl flex items-center justify-center mb-5">
              <BookOpen className="text-[#2E7D32]" size={32} />
            </div>
            <h3 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-3 tracking-[-0.1px]">
              Custom Worksheets
            </h3>
            <p className="text-[16px] leading-[24px] text-[#5C5C5C]">
              Generate beautiful, printable worksheets for coloring, writing practice, math exercises, and more - all personalized.
            </p>
          </div>

          <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] hover:shadow-[0_4px_16px_rgba(46,125,50,0.12)] hover:scale-[1.02] transition-all duration-300">
            <div className="bg-[#E8F5E8] w-16 h-16 rounded-xl flex items-center justify-center mb-5">
              <Users className="text-[#2E7D32]" size={32} />
            </div>
            <h3 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-3 tracking-[-0.1px]">
              Expert Guidance
            </h3>
            <p className="text-[16px] leading-[24px] text-[#5C5C5C]">
              Access authentic Montessori principles and methods, adapted for modern homes and busy parent schedules.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen1State1Landing; 