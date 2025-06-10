import React, { useState } from 'react';
import { BookOpen, Palette, ChevronLeft, ChevronRight, AlertTriangle, CheckCircle } from 'lucide-react';

const Screen4State2ActivityCustomization = () => {
  const [difficulty, setDifficulty] = useState(2);
  const [materials] = useState([
    { name: 'Colored paper', status: 'safe', warning: null },
    { name: 'Scissors', status: 'warning', warning: 'Adult supervision recommended' },
    { name: 'Wooden blocks', status: 'safe', warning: null },
    { name: 'Glue stick', status: 'safe', warning: null },
  ]);

  const difficultyLevels = ['Easy', 'Medium', 'Challenging'];

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        10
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
      <div className="max-w-4xl mx-auto px-8 pt-12 pb-20">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] mb-4 tracking-[-0.3px]">
            Customize Your Activities
          </h1>
          <p className="text-[18px] leading-[26px] text-[#5C5C5C] max-w-2xl mx-auto">
            Fine-tune the activities to perfectly match your child's needs and your home environment.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex justify-center mb-8">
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
            <div className="w-12 h-0.5 bg-[#E8E8E8] rounded-full"></div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#E8E8E8] rounded-full"></div>
              <span className="text-[14px] text-[#8C8C8C]">Your activities</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Customization */}
          <div className="lg:col-span-2 space-y-8">


            {/* Difficulty Slider */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <label className="block text-[14px] leading-[20px] font-medium text-[#2C2C2C] mb-4 tracking-[0.3px]">
                Difficulty Level
              </label>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  {difficultyLevels.map((level, index) => (
                    <span 
                      key={level}
                      className={`text-[14px] ${
                        index === difficulty ? 'text-[#2E7D32] font-medium' : 'text-[#8C8C8C]'
                      }`}
                    >
                      {level}
                    </span>
                  ))}
                </div>
                <div className="relative">
                  <input
                    type="range"
                    min="0"
                    max="2"
                    value={difficulty}
                    onChange={(e) => setDifficulty(parseInt(e.target.value))}
                    className="w-full h-2 bg-[#E8E8E8] rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #2E7D32 0%, #2E7D32 ${(difficulty / 2) * 100}%, #E8E8E8 ${(difficulty / 2) * 100}%, #E8E8E8 100%)`
                    }}
                  />
                  <div 
                    className="absolute top-0 w-6 h-6 bg-[#2E7D32] border-4 border-white rounded-full shadow-md transform -translate-y-2 pointer-events-none"
                    style={{ left: `calc(${(difficulty / 2) * 100}% - 12px)` }}
                  ></div>
                </div>
                <div className="text-center">
                  <span className="text-[16px] font-medium text-[#2E7D32]">{difficultyLevels[difficulty]}</span>
                  <p className="text-[14px] text-[#8C8C8C] mt-1">
                    {difficulty === 0 && 'Simple activities with minimal setup'}
                    {difficulty === 1 && 'Moderate challenge with some complexity'}
                    {difficulty === 2 && 'Advanced projects requiring focus'}
                  </p>
                </div>
              </div>
            </div>



            {/* Safety Disclaimer */}
            <div className="bg-[#FFF8F0] rounded-2xl p-6 border-2 border-[#FFE0B2]">
              <div className="flex items-start gap-3">
                <AlertTriangle className="text-[#FF8F00] flex-shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-2">Safety Notice</h3>
                  <p className="text-[14px] text-[#5C5C5C] leading-[20px]">
                    All activities should be supervised by an adult. Parents and caregivers are responsible for ensuring the safety and appropriateness of activities for their children. We are not liable for any incidents that may occur during activity implementation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Material Validation */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-4">Material Safety Check</h3>
              <div className="space-y-3">
                {materials.map((material, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                      material.status === 'safe' ? 'bg-[#E8F5E8]' : 'bg-[#FFF8F0]'
                    }`}>
                      {material.status === 'safe' ? (
                        <CheckCircle className="text-[#388E3C]" size={14} />
                      ) : (
                        <AlertTriangle className="text-[#FF8F00]" size={14} />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-[14px] font-medium text-[#2C2C2C]">{material.name}</p>
                      {material.warning && (
                        <p className="text-[12px] text-[#FF8F00] mt-1">{material.warning}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Example Preview */}
            <div className="bg-[#F5F6F4] rounded-2xl p-6 shadow-[0_2px_6px_rgba(0,0,0,0.06)]">
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-3">Similar Activity Example</h3>
              <div className="bg-[#FFFFFF] rounded-xl p-4 border border-[#E8E8E8]">
                <div className="w-full h-24 bg-[#E8F5E8] rounded-lg mb-3 flex items-center justify-center">
                  <Palette className="text-[#2E7D32]" size={24} />
                </div>
                <h4 className="text-[14px] font-medium text-[#2C2C2C] mb-1">Rainbow Paper Collage</h4>
                <p className="text-[12px] text-[#8C8C8C] mb-2">30 minutes • Medium difficulty</p>
                <p className="text-[12px] text-[#5C5C5C]">
                  Create beautiful collages using torn colored paper and simple shapes...
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex gap-3">
              <button className="flex-1 border-2 border-[#2E7D32] text-[#2E7D32] bg-transparent h-12 rounded-xl font-medium text-base tracking-[0.2px] hover:bg-[#E8F5E8] transition-all duration-300 flex items-center justify-center gap-2">
                <ChevronLeft size={16} />
                Back
              </button>
              <button className="flex-1 bg-[#2E7D32] text-[#FAFAFA] h-12 rounded-xl font-medium text-base tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300 flex items-center justify-center gap-2">
                Generate Activities
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen4State2ActivityCustomization; 