import React, { useState } from 'react';
import { BookOpen, ChevronRight, FileText, Eye, Type, BookOpenCheck, Target, Users } from 'lucide-react';

const Screen6State2CategorySelected = () => {
  const [selectedAge, setSelectedAge] = useState(5);

  const worksheetTypes = [
    {
      id: 'word-family',
      title: 'Word Family Practice',
      description: 'Practice words that share common endings like -at, -ing, -ed',
      icon: <Type size={32} className="text-[#42A5F5]" />,
      difficulty: 'Easy',
      ageRange: '4-6 years',
      preview: '/api/placeholder/120/160',
      examples: ['-at family: cat, bat, hat', '-ing family: sing, ring, king']
    },
    {
      id: 'sight-words',
      title: 'Sight Word Worksheets',
      description: 'High-frequency words that children should recognize instantly',
      icon: <Eye size={32} className="text-[#66BB6A]" />,
      difficulty: 'Medium',
      ageRange: '5-7 years',
      preview: '/api/placeholder/120/160',
      examples: ['Dolch word lists', 'Fry sight words', 'Custom word sets']
    },
    {
      id: 'letter-recognition',
      title: 'Letter Recognition',
      description: 'Identify, trace, and practice both uppercase and lowercase letters',
      icon: <FileText size={32} className="text-[#FFA726]" />,
      difficulty: 'Easy',
      ageRange: '3-5 years',
      preview: '/api/placeholder/120/160',
      examples: ['Letter tracing', 'Letter matching', 'Alphabet practice']
    },
    {
      id: 'vocabulary',
      title: 'Vocabulary Building',
      description: 'Expand vocabulary with themed word lists and definitions',
      icon: <BookOpenCheck size={32} className="text-[#AB47BC]" />,
      difficulty: 'Medium',
      ageRange: '6-8 years',
      preview: '/api/placeholder/120/160',
      examples: ['Animal names', 'Color words', 'Action verbs']
    }
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-[#E8F5E8] text-[#388E3C]';
      case 'Medium': return 'bg-[#FFF8F0] text-[#FF8F00]';
      case 'Challenging': return 'bg-[#FFE8E8] text-[#D32F2F]';
      default: return 'bg-[#E8E8E8] text-[#8C8C8C]';
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        16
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
                Generate Activities
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                My Collection
              </button>
              <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium">
                Generators
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Account
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8 pt-12 pb-20">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 mb-8">
          <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-[14px] font-medium">
            Generators
          </button>
          <ChevronRight className="text-[#8C8C8C]" size={16} />
          <span className="text-[14px] font-medium text-[#2C2C2C]">Word Worksheets</span>
        </div>

        {/* Page Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-[#E8F5E8] rounded-2xl flex items-center justify-center">
              <FileText className="text-[#42A5F5]" size={32} />
            </div>
            <div>
              <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] tracking-[-0.3px]">
                Word Worksheets
              </h1>
              <p className="text-[18px] leading-[26px] text-[#5C5C5C]">
                Create custom worksheets for word families, sight words, letter recognition, and vocabulary building.
              </p>
            </div>
          </div>
        </div>

        {/* Age Range Selector */}
        <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Users className="text-[#2E7D32]" size={20} />
              <h3 className="text-[18px] font-medium text-[#2C2C2C]">Select Age Range</h3>
            </div>
            <span className="text-[16px] font-semibold text-[#2E7D32]">{selectedAge} years old</span>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between text-[14px] text-[#8C8C8C]">
              <span>3 years</span>
              <span>8 years</span>
            </div>
            <div className="relative">
              <input
                type="range"
                min="3"
                max="8"
                value={selectedAge}
                onChange={(e) => setSelectedAge(parseInt(e.target.value))}
                className="w-full h-2 bg-[#E8E8E8] rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #2E7D32 0%, #2E7D32 ${((selectedAge - 3) / 5) * 100}%, #E8E8E8 ${((selectedAge - 3) / 5) * 100}%, #E8E8E8 100%)`
                }}
              />
              <div 
                className="absolute top-0 w-6 h-6 bg-[#2E7D32] border-4 border-white rounded-full shadow-md transform -translate-y-2 pointer-events-none"
                style={{ left: `calc(${((selectedAge - 3) / 5) * 100}% - 12px)` }}
              ></div>
            </div>
            <p className="text-[14px] text-[#5C5C5C] text-center">
              Worksheets will be customized for {selectedAge}-year-old development level
            </p>
          </div>
        </div>

        {/* Worksheet Types Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {worksheetTypes.map((type) => (
            <div
              key={type.id}
              className="bg-[#F5F6F4] rounded-[14px] p-[18px] shadow-[0_2px_6px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] hover:scale-[1.02] transition-all duration-300 cursor-pointer group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#FFFFFF] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {type.icon}
                  </div>
                  <div>
                    <h3 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-1 tracking-[-0.1px]">
                      {type.title}
                    </h3>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-[12px] font-medium ${getDifficultyColor(type.difficulty)}`}>
                        {type.difficulty}
                      </span>
                      <span className="text-[14px] text-[#8C8C8C]">{type.ageRange}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-[16px] leading-[24px] text-[#5C5C5C] mb-4">
                {type.description}
              </p>

              {/* Examples */}
              <div className="mb-6">
                <h4 className="text-[14px] font-medium text-[#2C2C2C] mb-2">Examples:</h4>
                <ul className="space-y-1">
                  {type.examples.map((example, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Target className="text-[#66BB6A] mt-0.5" size={12} />
                      <span className="text-[14px] text-[#5C5C5C]">{example}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Preview Thumbnail */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-20 bg-[#E8E8E8] rounded-lg flex items-center justify-center">
                    <div className="text-[10px] text-[#8C8C8C] text-center">
                      Preview<br/>Sample
                    </div>
                  </div>
                  <div>
                    <p className="text-[12px] text-[#8C8C8C] mb-1">Sample Output</p>
                    <p className="text-[14px] font-medium text-[#2C2C2C]">Letter Practice Sheet</p>
                  </div>
                </div>
                
                <button className="bg-[#2E7D32] text-[#FAFAFA] h-10 px-4 rounded-[10px] font-medium text-[14px] tracking-[0.2px] hover:bg-[#1B5E20] transition-all duration-300 flex items-center gap-2">
                  Create
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Access Section */}
        <div className="bg-[#E8F5E8] rounded-2xl p-6">
          <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-4">🚀 Quick Start Options</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <button className="bg-[#FFFFFF] p-4 rounded-xl border border-[#E8E8E8] hover:border-[#2E7D32] hover:shadow-[0_2px_8px_rgba(46,125,50,0.12)] transition-all duration-300 text-left group">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-[#E8F5E8] rounded-lg flex items-center justify-center group-hover:bg-[#2E7D32] transition-colors duration-300">
                  <Type className="text-[#2E7D32] group-hover:text-white" size={16} />
                </div>
                <span className="text-[14px] font-medium text-[#2C2C2C]">Popular Templates</span>
              </div>
              <p className="text-[12px] text-[#8C8C8C]">Start with pre-designed worksheet formats</p>
            </button>

            <button className="bg-[#FFFFFF] p-4 rounded-xl border border-[#E8E8E8] hover:border-[#2E7D32] hover:shadow-[0_2px_8px_rgba(46,125,50,0.12)] transition-all duration-300 text-left group">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-[#E8F5E8] rounded-lg flex items-center justify-center group-hover:bg-[#2E7D32] transition-colors duration-300">
                  <Target className="text-[#2E7D32] group-hover:text-white" size={16} />
                </div>
                <span className="text-[14px] font-medium text-[#2C2C2C]">Skill Assessment</span>
              </div>
              <p className="text-[12px] text-[#8C8C8C]">Generate based on child's current level</p>
            </button>

            <button className="bg-[#FFFFFF] p-4 rounded-xl border border-[#E8E8E8] hover:border-[#2E7D32] hover:shadow-[0_2px_8px_rgba(46,125,50,0.12)] transition-all duration-300 text-left group">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-[#E8F5E8] rounded-lg flex items-center justify-center group-hover:bg-[#2E7D32] transition-colors duration-300">
                  <BookOpenCheck className="text-[#2E7D32] group-hover:text-white" size={16} />
                </div>
                <span className="text-[14px] font-medium text-[#2C2C2C]">Curriculum Aligned</span>
              </div>
              <p className="text-[12px] text-[#8C8C8C]">Match specific educational standards</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen6State2CategorySelected; 