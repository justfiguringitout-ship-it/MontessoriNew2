import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Sparkles, Loader2 } from 'lucide-react';
import { generationAPI } from '../lib/api';

const Screen4State1InputCollection = () => {
  const navigate = useNavigate();
  const [householdItems, setHouseholdItems] = useState('');
  const [selectedAge, setSelectedAge] = useState(4);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!householdItems.trim()) return;
    
    setIsGenerating(true);
    
    try {
      // Call the real backend API to generate activities
      const response = await generationAPI.generateActivity({
        householdItems: householdItems.trim(),
        childAge: selectedAge,
        activityType: 'montessori',
        difficulty: 'age-appropriate'
      });
      
      // Navigate to results with the generated data
      navigate('/generate/results', { 
        state: { 
          generationId: response.data.generationId,
          generatedActivities: response.data.activities 
        } 
      });
    } catch (error) {
      console.error('Error generating activities:', error);
      // Show error message but for now just navigate anyway
      navigate('/generate/results');
    } finally {
      setIsGenerating(false);
    }
  };

  const isFormValid = householdItems.trim().length > 10;

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        9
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
              <button onClick={() => navigate('/generate')} className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium">
                Generate Activities
              </button>
              <button onClick={() => navigate('/collections')} className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                My Collection
              </button>
              <button onClick={() => navigate('/generators')} className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Worksheets
              </button>
              <button onClick={() => navigate('/subscription')} className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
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
            Create Custom Activities
          </h1>
          <p className="text-[18px] leading-[26px] text-[#5C5C5C] max-w-2xl mx-auto">
            Tell us what you have at home, and we'll create personalized Montessori activities that spark curiosity and learning.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#2E7D32] rounded-full"></div>
              <span className="text-[14px] font-medium text-[#2E7D32]">List your items</span>
            </div>
            <div className="w-12 h-0.5 bg-[#E8E8E8] rounded-full"></div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#E8E8E8] rounded-full"></div>
              <span className="text-[14px] text-[#8C8C8C]">Your activities</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Input Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Household Items Input */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <label className="block text-[14px] leading-[20px] font-medium text-[#2C2C2C] mb-3 tracking-[0.3px]">
                What do you have at home?
              </label>
              <textarea
                value={householdItems}
                onChange={(e) => setHouseholdItems(e.target.value)}
                className="w-full min-h-[120px] px-4 py-4 rounded-[10px] border-[1.5px] border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none resize-none"
                placeholder="List items you have at home (e.g., wooden spoons, cardboard boxes, fabric scraps, buttons, rice, colored paper)..."
              />

              <p className="text-[12px] text-[#8C8C8C] mt-3 tracking-[0.4px]">
                TIP: Just list all the items you have - we'll generate activities automatically
              </p>
            </div>

            {/* Age Selection */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <label className="block text-[14px] leading-[20px] font-medium text-[#2C2C2C] mb-4 tracking-[0.3px]">
                Child's Age
              </label>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[#8C8C8C]">2 years</span>
                  <span className="text-[14px] text-[#8C8C8C]">8 years</span>
                </div>
                <div className="relative">
                  <input
                    type="range"
                    min="2"
                    max="8"
                    value={selectedAge}
                    onChange={(e) => setSelectedAge(parseInt(e.target.value))}
                    className="w-full h-2 bg-[#E8E8E8] rounded-lg appearance-none cursor-pointer slider"
                    style={{
                      background: `linear-gradient(to right, #2E7D32 0%, #2E7D32 ${((selectedAge - 2) / 6) * 100}%, #E8E8E8 ${((selectedAge - 2) / 6) * 100}%, #E8E8E8 100%)`
                    }}
                  />
                  <div 
                    className="absolute top-0 w-6 h-6 bg-[#2E7D32] border-4 border-white rounded-full shadow-md transform -translate-y-2 pointer-events-none"
                    style={{ left: `calc(${((selectedAge - 2) / 6) * 100}% - 12px)` }}
                  ></div>
                </div>
                <div className="text-center">
                  <span className="text-[18px] font-semibold text-[#2E7D32]">{selectedAge} years old</span>
                </div>
              </div>
            </div>


          </div>

          {/* Sidebar */}
          <div className="space-y-6">

            {/* Help Tips */}
            <div className="bg-[#F9F9F7] rounded-2xl p-6">
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-3">💡 Tips for Better Activities</h3>
              <ul className="space-y-2 text-[14px] text-[#5C5C5C]">
                <li className="flex items-start gap-2">
                  <span className="text-[#66BB6A] mt-0.5">•</span>
                  Include everyday household items like spoons, boxes, or fabric
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#66BB6A] mt-0.5">•</span>
                  Mention colors, shapes, or textures of your materials
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#66BB6A] mt-0.5">•</span>
                  The more items you list, the more creative our suggestions
                </li>
              </ul>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={!isFormValid || isGenerating}
              className={`w-full h-12 rounded-xl font-medium text-base tracking-[0.2px] transition-all duration-300 flex items-center justify-center gap-2 ${
                isFormValid && !isGenerating
                  ? 'bg-[#2E7D32] text-[#FAFAFA] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)]'
                  : 'bg-[#E8E8E8] text-[#8C8C8C] cursor-not-allowed'
              }`}
            >
              {isGenerating ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Generating Activities...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Generate Activities
                </>
              )}
            </button>
            
            {!isFormValid && (
              <p className="text-[12px] text-[#8C8C8C] text-center tracking-[0.4px]">
                Please describe what items you have at home to continue
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen4State1InputCollection; 