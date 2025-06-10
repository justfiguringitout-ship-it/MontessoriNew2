import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users, Heart, Target } from 'lucide-react';

const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Header */}
      <header className="bg-[#FAFAFA] shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
              <BookOpen className="text-[#2E7D32]" size={32} />
              <h1 className="text-2xl font-bold text-[#2C2C2C]">Montessori Activities</h1>
            </div>
            <nav className="flex items-center gap-8">
              <button 
                onClick={() => navigate('/generate')}
                className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium"
              >
                Activities
              </button>
              <button 
                onClick={() => navigate('/generators')}
                className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium"
              >
                Worksheets
              </button>
              <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium">
                About
              </button>
              <button 
                onClick={() => navigate('/auth/login')}
                className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium"
              >
                Sign In
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8 pt-16 pb-20">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-[36px] leading-[44px] font-bold text-[#2C2C2C] mb-6 tracking-[-0.5px]">
            About Montessori Activities
          </h2>
          <p className="text-[18px] leading-[26px] text-[#5C5C5C] max-w-3xl mx-auto">
            We believe every child deserves access to authentic Montessori education. Our platform empowers parents and educators 
            to create meaningful learning experiences using everyday household items.
          </p>
        </div>

        {/* Mission & Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-[#FFFFFF] rounded-2xl p-8 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] text-center">
            <div className="bg-[#E8F5E8] w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto">
              <Target className="text-[#2E7D32]" size={32} />
            </div>
            <h3 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-4">
              Our Mission
            </h3>
            <p className="text-[16px] leading-[24px] text-[#5C5C5C]">
              To make authentic Montessori education accessible to every family by transforming everyday items into powerful learning tools.
            </p>
          </div>

          <div className="bg-[#FFFFFF] rounded-2xl p-8 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] text-center">
            <div className="bg-[#E8F5E8] w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto">
              <Heart className="text-[#2E7D32]" size={32} />
            </div>
            <h3 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-4">
              Our Values
            </h3>
            <p className="text-[16px] leading-[24px] text-[#5C5C5C]">
              Child-centered learning, respect for natural development, hands-on exploration, and fostering independence and curiosity.
            </p>
          </div>

          <div className="bg-[#FFFFFF] rounded-2xl p-8 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] text-center">
            <div className="bg-[#E8F5E8] w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto">
              <Users className="text-[#2E7D32]" size={32} />
            </div>
            <h3 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-4">
              Our Community
            </h3>
            <p className="text-[16px] leading-[24px] text-[#5C5C5C]">
              Join thousands of parents and educators creating magical learning moments at home with confidence and authenticity.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-[#FFFFFF] rounded-2xl p-8 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] mb-16">
          <h3 className="text-[28px] leading-[36px] font-bold text-[#2C2C2C] mb-6 text-center">
            Our Story
          </h3>
          <div className="max-w-4xl mx-auto">
            <p className="text-[16px] leading-[26px] text-[#5C5C5C] mb-6">
              Founded by a team of Montessori educators and technology enthusiasts, Montessori Activities was born from a simple observation: 
              parents everywhere wanted to provide their children with authentic Montessori experiences, but felt overwhelmed by where to start.
            </p>
            <p className="text-[16px] leading-[26px] text-[#5C5C5C] mb-6">
              We realized that the most powerful learning tools aren't expensive materials – they're the everyday items already in your home. 
              A kitchen colander becomes a fine motor activity, wooden spoons become sound makers, and cardboard boxes become infinite worlds of imagination.
            </p>
            <p className="text-[16px] leading-[26px] text-[#5C5C5C]">
              Our AI-powered platform takes the guesswork out of Montessori education, providing personalized activities that respect your child's 
              natural development while using items you already have. Every activity is grounded in authentic Montessori principles and designed 
              to foster independence, curiosity, and a lifelong love of learning.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-[#E8F5E8] rounded-2xl p-8">
          <h3 className="text-[24px] leading-[32px] font-semibold text-[#2C2C2C] mb-4">
            Ready to Start Your Montessori Journey?
          </h3>
          <p className="text-[16px] leading-[24px] text-[#5C5C5C] mb-6">
            Join our community and discover the magic of Montessori education at home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/auth/register')}
              className="bg-[#2E7D32] text-[#FAFAFA] h-12 px-6 rounded-xl font-medium text-base tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300"
            >
              Get Started Free
            </button>
            <button 
              onClick={() => navigate('/discover')}
              className="border-2 border-[#2E7D32] text-[#2E7D32] bg-transparent h-12 px-6 rounded-xl font-medium text-base tracking-[0.2px] hover:bg-[#E8F5E8] transition-all duration-300"
            >
              Explore Activities
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage; 