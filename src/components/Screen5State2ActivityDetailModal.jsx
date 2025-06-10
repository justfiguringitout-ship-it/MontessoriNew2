import React, { useState } from 'react';
import { BookOpen, X, Clock, Users, CheckCircle, AlertTriangle, Heart, Share2, Printer, Star } from 'lucide-react';

const Screen5State2ActivityDetailModal = () => {
  const [isSaved, setIsSaved] = useState(false);

  const activity = {
    title: "Rainbow Paper Sorting",
    duration: "25 minutes",
    difficulty: "Easy",
    ageRange: "3-5 years",
    supervision: "Independent",
    description: "Create a colorful learning experience by sorting colored papers by hue, developing color recognition and fine motor skills through hands-on exploration.",
    materials: [
      { name: "Colored paper (red, blue, yellow, green)", available: true, note: "Construction paper works best" },
      { name: "Small baskets or containers", available: true, note: "4-6 containers needed" },
      { name: "Wooden blocks (optional)", available: true, note: "For advanced sorting" },
      { name: "Scissors (adult use)", available: true, note: "Pre-cut papers if needed" }
    ],
    instructions: [
      {
        step: 1,
        title: "Prepare the Materials",
        description: "Cut colored paper into various shapes and sizes. Create 4-6 different color groups with multiple pieces in each color.",
        tip: "Make pieces large enough for small hands to handle easily"
      },
      {
        step: 2,
        title: "Set Up Sorting Area",
        description: "Place small baskets or containers in a row on a table or mat. Label each container with a color sample if desired.",
        tip: "Use a neutral-colored work mat to help colors stand out"
      },
      {
        step: 3,
        title: "Demonstrate the Activity",
        description: "Show your child how to pick up one piece of paper, identify its color, and place it in the matching container.",
        tip: "Move slowly and deliberately to help them follow the process"
      },
      {
        step: 4,
        title: "Encourage Independent Sorting",
        description: "Let your child sort the remaining papers independently. Offer gentle guidance only when needed.",
        tip: "Resist the urge to correct immediately - learning happens through trial and error"
      },
      {
        step: 5,
        title: "Extend the Learning",
        description: "Once sorted, count the pieces in each container together. Discuss which color has the most or least pieces.",
        tip: "This introduces early math concepts naturally"
      }
    ],
    learningObjectives: [
      {
        category: "Cognitive Development",
        objectives: ["Color recognition and discrimination", "Categorization and classification skills", "Visual processing"]
      },
      {
        category: "Fine Motor Skills",
        objectives: ["Pincer grasp development", "Hand-eye coordination", "Bilateral coordination"]
      },
      {
        category: "Executive Function",
        objectives: ["Sustained attention", "Working memory", "Cognitive flexibility"]
      }
    ],
    safetyNotes: [
      "Ensure paper pieces are large enough to prevent choking hazards",
      "Supervise scissor use if child wants to help with cutting",
      "Check that containers are stable and won't tip easily"
    ],
    variations: [
      "Sort by shape instead of color",
      "Add texture sorting with different paper types",
      "Create patterns with sorted colors",
      "Use the activity for counting practice"
    ]
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-[#E8F5E8] text-[#388E3C]';
      case 'Medium': return 'bg-[#FFF8F0] text-[#FF8F00]';
      case 'Challenging': return 'bg-[#FFE8E8] text-[#D32F2F]';
      default: return 'bg-[#E8E8E8] text-[#8C8C8C]';
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter'] relative">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium z-30">
        13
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

      {/* Background Content (dimmed) */}
      <div className="max-w-6xl mx-auto px-8 pt-12 pb-20 opacity-30">
        <div className="text-center mb-12">
          <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] tracking-[-0.3px] mb-4">
            Your Custom Activities are Ready!
          </h1>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-[#FFFFFF] rounded-2xl p-6 h-64 border border-[#E8E8E8]"></div>
            <div className="bg-[#FFFFFF] rounded-2xl p-6 h-64 border border-[#E8E8E8]"></div>
            <div className="bg-[#FFFFFF] rounded-2xl p-6 h-64 border border-[#E8E8E8]"></div>
          </div>
        </div>
      </div>

      {/* Full-Screen Modal */}
      <div className="fixed inset-0 bg-[#1A1A1A] bg-opacity-60 flex items-center justify-center p-4 z-20">
        <div className="bg-[#FFFFFF] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.16)] animate-in slide-in-from-bottom-4 duration-300">
          
          {/* Modal Header */}
          <div className="p-6 border-b border-[#E8E8E8] flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#E8F5E8] rounded-2xl flex items-center justify-center text-2xl">
                🌈
              </div>
              <div>
                <h2 className="text-[26px] leading-[32px] font-semibold text-[#2C2C2C] tracking-[-0.2px]">
                  {activity.title}
                </h2>
                <div className="flex items-center gap-4 mt-1">
                  <div className="flex items-center gap-1 text-[14px] text-[#8C8C8C]">
                    <Clock size={14} />
                    {activity.duration}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[12px] font-medium ${getDifficultyColor(activity.difficulty)}`}>
                    {activity.difficulty}
                  </span>
                  <div className="flex items-center gap-1 text-[14px] text-[#8C8C8C]">
                    <Users size={14} />
                    {activity.supervision}
                  </div>
                </div>
              </div>
            </div>
            <button className="text-[#8C8C8C] hover:text-[#2C2C2C] transition-colors p-2">
              <X size={24} />
            </button>
          </div>

          {/* Modal Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-200px)]">
            <div className="p-6 space-y-8">
              {/* Activity Description */}
              <div>
                <p className="text-[18px] leading-[26px] text-[#5C5C5C]">
                  {activity.description}
                </p>
              </div>

              {/* Materials Section */}
              <div className="bg-[#F8F9F8] rounded-2xl p-6">
                <h3 className="text-[18px] leading-[24px] font-medium text-[#2C2C2C] mb-4 flex items-center gap-2">
                  <CheckCircle className="text-[#388E3C]" size={20} />
                  Materials Needed
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {activity.materials.map((material, index) => (
                    <div key={index} className="flex items-start gap-3">
                                             <CheckCircle 
                         className={`mt-0.5 ${material.available ? 'text-[#388E3C]' : 'text-[#E8E8E8]'}`} 
                         size={16} 
                       />
                      <div className="flex-1">
                        <p className={`text-[14px] font-medium ${material.available ? 'text-[#2C2C2C]' : 'text-[#8C8C8C]'}`}>
                          {material.name}
                        </p>
                        {material.note && (
                          <p className="text-[12px] text-[#8C8C8C] mt-1">{material.note}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step-by-Step Instructions */}
              <div>
                <h3 className="text-[18px] leading-[24px] font-medium text-[#2C2C2C] mb-6">
                  Step-by-Step Instructions
                </h3>
                <div className="space-y-6">
                  {activity.instructions.map((instruction) => (
                    <div key={instruction.step} className="flex gap-4">
                      <div className="w-8 h-8 bg-[#2E7D32] text-white rounded-full flex items-center justify-center text-[14px] font-medium flex-shrink-0">
                        {instruction.step}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-[16px] font-medium text-[#2C2C2C] mb-2">
                          {instruction.title}
                        </h4>
                        <p className="text-[16px] leading-[24px] text-[#5C5C5C] mb-2">
                          {instruction.description}
                        </p>
                        {instruction.tip && (
                          <div className="bg-[#E8F5E8] rounded-lg p-3 mt-3">
                            <p className="text-[14px] text-[#2E7D32]">
                              <strong>💡 Tip:</strong> {instruction.tip}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Learning Objectives */}
              <div className="bg-[#66BB6A] bg-opacity-10 rounded-2xl p-6">
                <h3 className="text-[18px] leading-[24px] font-medium text-[#2C2C2C] mb-4">
                  Learning Objectives
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {activity.learningObjectives.map((category, index) => (
                    <div key={index}>
                      <h4 className="text-[14px] font-medium text-[#2E7D32] mb-3">
                        {category.category}
                      </h4>
                      <ul className="space-y-2">
                        {category.objectives.map((objective, objIndex) => (
                          <li key={objIndex} className="flex items-start gap-2">
                            <Star className="text-[#66BB6A] mt-0.5" size={12} />
                            <span className="text-[14px] text-[#5C5C5C]">{objective}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Safety Notes */}
              {activity.safetyNotes.length > 0 && (
                <div className="bg-[#FFF8F0] border border-[#FF8F00] rounded-2xl p-6">
                  <h3 className="text-[18px] leading-[24px] font-medium text-[#2C2C2C] mb-4 flex items-center gap-2">
                    <AlertTriangle className="text-[#FF8F00]" size={20} />
                    Safety Notes
                  </h3>
                  <ul className="space-y-2">
                    {activity.safetyNotes.map((note, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <AlertTriangle className="text-[#FF8F00] mt-0.5" size={14} />
                        <span className="text-[14px] text-[#5C5C5C]">{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Activity Variations */}
              <div>
                <h3 className="text-[18px] leading-[24px] font-medium text-[#2C2C2C] mb-4">
                  🎨 Try These Variations
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {activity.variations.map((variation, index) => (
                    <div key={index} className="bg-[#F9F9F7] rounded-lg p-4">
                      <p className="text-[14px] text-[#5C5C5C]">{variation}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Fixed Action Bar */}
          <div className="border-t border-[#E8E8E8] p-6 bg-[#FAFAFA]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-[14px] tracking-[0.2px] transition-all duration-300 ${
                    isSaved 
                      ? 'bg-[#2E7D32] text-white' 
                      : 'bg-[#E8F5E8] text-[#2E7D32] hover:bg-[#A5D6A7]'
                  }`}
                >
                  <Heart size={16} className={isSaved ? 'fill-current' : ''} />
                  {isSaved ? 'Saved!' : 'Save Activity'}
                </button>
                <button className="flex items-center gap-2 bg-[#E8F5E8] text-[#2E7D32] px-4 py-2 rounded-xl font-medium text-[14px] tracking-[0.2px] hover:bg-[#A5D6A7] transition-all duration-300">
                  <Share2 size={16} />
                  Share
                </button>
              </div>
              <button className="bg-[#2E7D32] text-[#FAFAFA] px-6 py-2 rounded-xl font-medium text-[14px] tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300 flex items-center gap-2">
                <Printer size={16} />
                Print Activity
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen5State2ActivityDetailModal; 