import React, { useState } from 'react';
import { BookOpen, ChevronRight, Calculator, Plus, Minus, Hash, Shapes, Eye, Wand2, Key } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Screen7State2MathWorksheetCustomization = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('counting');
  const [selectedRange, setSelectedRange] = useState('1-10');
  const [includeAnswerKey, setIncludeAnswerKey] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const mathTabs = [
    { id: 'counting', label: 'Counting', icon: <Hash size={16} /> },
    { id: 'addition', label: 'Addition', icon: <Plus size={16} /> },
    { id: 'subtraction', label: 'Subtraction', icon: <Minus size={16} /> },
    { id: 'patterns', label: 'Patterns', icon: <Shapes size={16} /> }
  ];

  const numberRanges = [
    { id: '1-10', label: '1 to 10', description: 'Perfect for beginners', min: 1, max: 10 },
    { id: '10-20', label: '10 to 20', description: 'Building on basics', min: 10, max: 20 },
    { id: '1-50', label: '1 to 50', description: 'Expanding number sense', min: 1, max: 50 },
    { id: '50-100', label: '50 to 100', description: 'Advanced counting', min: 50, max: 100 }
  ];

  const currentRange = numberRanges.find(r => r.id === selectedRange);
  const problemCount = 8; // Fixed to 8 problems

  const generateWorksheet = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 2000);
  };

  // Generate randomized problems for preview
  const generateRandomProblems = () => {
    const problems = [];
    const { min, max } = currentRange;
    
    for (let i = 0; i < problemCount; i++) {
      if (activeTab === 'counting') {
        // Random number of objects to count (1-8 for visual display)
        const count = Math.floor(Math.random() * Math.min(8, max - min + 1)) + 1;
        problems.push({ type: 'count', value: count });
      } else if (activeTab === 'addition') {
        const a = Math.floor(Math.random() * (max - min + 1)) + min;
        const b = Math.floor(Math.random() * (max - a)) + 1;
        problems.push({ type: 'addition', a, b, result: a + b });
      } else if (activeTab === 'subtraction') {
        const a = Math.floor(Math.random() * (max - min + 1)) + min;
        const b = Math.floor(Math.random() * a) + 1;
        problems.push({ type: 'subtraction', a, b, result: a - b });
      } else if (activeTab === 'patterns') {
        const patterns = ['●○●○●_?', '▲▲○▲▲_?', '123_45', 'ABAB_?'];
        const pattern = patterns[Math.floor(Math.random() * patterns.length)];
        problems.push({ type: 'pattern', pattern });
      }
    }
    return problems;
  };

  const getTabContent = () => {
    switch (activeTab) {
      case 'counting':
        return {
          title: 'Counting Practice',
          description: 'Count pictures and write numbers',
          examples: ['Count the apples: 🍎🍎🍎 = ?', 'How many monkeys? 🐵🐵 = ?']
        };
      case 'addition':
        return {
          title: 'Addition Problems',
          description: 'Simple addition within number range',
          examples: ['3 + 2 = ?', '🍎🍎🍎 + 🍎🍎 = ?']
        };
      case 'subtraction':
        return {
          title: 'Subtraction Practice',
          description: 'Take away problems with visuals',
          examples: ['5 - 2 = ?', 'Cross out: 🍎🍎🍎🍎🍎 - 🍎🍎 = ?']
        };
      case 'patterns':
        return {
          title: 'Pattern Recognition',
          description: 'Complete sequences and patterns',
          examples: ['●○●○●_?', '1,2,1,2,1,_?', '🔴🔵🔴🔵_?']
        };
      default:
        return { title: '', description: '', examples: [] };
    }
  };

  const tabContent = getTabContent();
  const randomProblems = generateRandomProblems();

  // Visual elements for counting
  const getVisualElement = (index) => {
    const visuals = ['🍎', '🐵', '⭐', '🟦', '🔴', '🍌'];
    return visuals[index % visuals.length];
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        18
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
              <button onClick={() => navigate('/generate')} className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Generate Activities
              </button>
              <button onClick={() => navigate('/collections')} className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                My Collection
              </button>
              <button onClick={() => navigate('/generators')} className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium">
                Generators
              </button>
              <button onClick={() => navigate('/subscription')} className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Account
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 pt-12 pb-20">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 mb-8">
          <button onClick={() => navigate('/generators')} className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-[14px] font-medium">
            Generators
          </button>
          <ChevronRight className="text-[#8C8C8C]" size={16} />
          <button onClick={() => navigate('/generators/math')} className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-[14px] font-medium">
            Math Worksheets
          </button>
          <ChevronRight className="text-[#8C8C8C]" size={16} />
          <span className="text-[14px] font-medium text-[#2C2C2C]">Customize Math Worksheet</span>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] mb-2 tracking-[-0.3px]">
            Create Math Worksheet
          </h1>
          <p className="text-[18px] leading-[26px] text-[#5C5C5C]">
            Generate structured math practice with pictures and fun visual elements. Each worksheet contains 8 randomized problems.
          </p>
        </div>

        {/* Math Type Tabs */}
        <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] mb-8">
          <div className="flex gap-1 mb-6">
            {mathTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-[14px] transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-[#2E7D32] text-white shadow-[0_2px_8px_rgba(46,125,50,0.24)]'
                    : 'text-[#5C5C5C] hover:bg-[#F8F9F8] hover:text-[#2E7D32]'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-[#F8F9F8] rounded-xl p-4">
            <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-2">{tabContent.title}</h3>
            <p className="text-[14px] text-[#5C5C5C] mb-3">{tabContent.description}</p>
            <div className="space-y-1">
              {tabContent.examples.map((example, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Calculator className="text-[#66BB6A]" size={12} />
                  <span className="text-[12px] text-[#8C8C8C]">{example}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Two-Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Controls */}
          <div className="space-y-6">
            {/* Number Range Selection */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <label className="block text-[14px] leading-[20px] font-medium text-[#2C2C2C] mb-4 tracking-[0.3px]">
                Number Range
              </label>
              <div className="grid grid-cols-2 gap-3">
                {numberRanges.map((range) => (
                  <button
                    key={range.id}
                    onClick={() => setSelectedRange(range.id)}
                    className={`p-4 rounded-xl border-2 text-left transition-all duration-250 ${
                      selectedRange === range.id
                        ? 'border-[#2E7D32] bg-[#E8F5E8] shadow-[0_2px_8px_rgba(46,125,50,0.12)]'
                        : 'border-[#E8E8E8] bg-[#FFFFFF] hover:border-[#A5D6A7]'
                    }`}
                  >
                    <div className={`text-[16px] font-medium mb-1 ${
                      selectedRange === range.id ? 'text-[#2E7D32]' : 'text-[#2C2C2C]'
                    }`}>
                      {range.label}
                    </div>
                    <p className="text-[12px] text-[#8C8C8C]">{range.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Worksheet Info */}
            <div className="bg-[#F9F9F7] rounded-2xl p-6">
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-3">📊 Worksheet Details</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[#5C5C5C]">Number of problems</span>
                  <span className="text-[14px] font-medium text-[#2E7D32]">8 problems</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[#5C5C5C]">Visual elements</span>
                  <span className="text-[14px] font-medium text-[#2E7D32]">Always included</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[#5C5C5C]">Number range</span>
                  <span className="text-[14px] font-medium text-[#2E7D32]">{currentRange.label}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[#5C5C5C]">Problem order</span>
                  <span className="text-[14px] font-medium text-[#2E7D32]">Randomized</span>
                </div>
              </div>
            </div>

            {/* Answer Key */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Key className="text-[#2E7D32]" size={20} />
                  <div>
                    <p className="text-[14px] font-medium text-[#2C2C2C]">Include Answer Key</p>
                    <p className="text-[12px] text-[#8C8C8C]">Generate answers on separate page</p>
                  </div>
                </div>
                <button
                  onClick={() => setIncludeAnswerKey(!includeAnswerKey)}
                  className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
                    includeAnswerKey ? 'bg-[#2E7D32]' : 'bg-[#E8E8E8]'
                  }`}
                >
                  <div
                    className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-all duration-300 ${
                      includeAnswerKey ? 'left-6' : 'left-0.5'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={generateWorksheet}
              disabled={isGenerating}
              className={`w-full h-12 rounded-xl font-medium text-base tracking-[0.2px] transition-all duration-300 flex items-center justify-center gap-2 ${
                isGenerating
                  ? 'bg-[#A5D6A7] text-[#2E7D32] cursor-not-allowed'
                  : 'bg-[#2E7D32] text-[#FAFAFA] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)]'
              }`}
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#2E7D32] border-t-transparent rounded-full animate-spin"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 size={16} />
                  Generate Math Worksheet
                </>
              )}
            </button>
          </div>

          {/* Right Column - Live Preview */}
          <div className="lg:sticky lg:top-8">
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[18px] font-medium text-[#2C2C2C]">Live Preview</h3>
                <div className="flex items-center gap-2">
                  <Eye className="text-[#8C8C8C]" size={16} />
                  <span className="text-[12px] text-[#8C8C8C]">Randomized order</span>
                </div>
              </div>

              {/* Worksheet Preview */}
              <div className="border border-[#E8E8E8] rounded-lg p-6 bg-[#FAFAFA] min-h-[500px]">
                {/* Preview Header */}
                <div className="text-center mb-6">
                  <h2 className="text-[20px] font-bold text-[#2C2C2C] mb-2">
                    {tabContent.title}
                  </h2>
                  <p className="text-[12px] text-[#8C8C8C]">Numbers {currentRange.label}</p>
                  <div className="w-24 h-0.5 bg-[#2E7D32] mx-auto mt-2"></div>
                </div>

                {/* Sample Problems - Grid Layout (Fixed) */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {randomProblems.map((problem, index) => (
                    <div key={index} className="bg-[#FFFFFF] p-4 rounded-lg border border-[#E8E8E8] text-center">
                      {problem.type === 'count' && (
                        <div>
                          <div className="flex justify-center gap-1 mb-2 flex-wrap">
                            {Array.from({ length: problem.value }, (_, i) => (
                              <span key={i} className="text-[20px]">{getVisualElement(index)}</span>
                            ))}
                          </div>
                          <div className="text-[14px] text-[#2C2C2C] mb-2">How many?</div>
                          <div className="w-8 h-0.5 bg-[#E8E8E8] mx-auto"></div>
                        </div>
                      )}
                      
                      {problem.type === 'addition' && (
                        <div>
                          <div className="flex justify-center gap-1 mb-1">
                            {Array.from({ length: Math.min(problem.a, 4) }, (_, i) => (
                              <span key={i} className="text-[16px]">{getVisualElement(index)}</span>
                            ))}
                          </div>
                          <div className="text-[12px] text-[#8C8C8C] mb-1">+</div>
                          <div className="flex justify-center gap-1 mb-2">
                            {Array.from({ length: Math.min(problem.b, 4) }, (_, i) => (
                              <span key={i} className="text-[16px]">{getVisualElement(index)}</span>
                            ))}
                          </div>
                          <div className="text-[16px] font-medium text-[#2C2C2C] mb-2">
                            {problem.a} + {problem.b} = ?
                          </div>
                          <div className="w-8 h-0.5 bg-[#E8E8E8] mx-auto"></div>
                        </div>
                      )}
                      
                      {problem.type === 'subtraction' && (
                        <div>
                          <div className="flex justify-center gap-1 mb-2">
                            {Array.from({ length: Math.min(problem.a, 6) }, (_, i) => (
                              <span key={i} className={`text-[16px] ${i < problem.b ? 'line-through opacity-50' : ''}`}>
                                {getVisualElement(index)}
                              </span>
                            ))}
                          </div>
                          <div className="text-[16px] font-medium text-[#2C2C2C] mb-2">
                            {problem.a} - {problem.b} = ?
                          </div>
                          <div className="w-8 h-0.5 bg-[#E8E8E8] mx-auto"></div>
                        </div>
                      )}
                      
                      {problem.type === 'pattern' && (
                        <div>
                          <div className="text-[16px] text-[#2C2C2C] mb-2">
                            {problem.pattern}
                          </div>
                          <div className="w-8 h-0.5 bg-[#E8E8E8] mx-auto"></div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8E8E8] text-center">
                  <p className="text-[12px] text-[#8C8C8C]">
                    Generated with Montessori Activities • 8 randomized problems • {currentRange.label} range
                    {includeAnswerKey && ' • Answer key included'}
                  </p>
                </div>
              </div>

              {/* Preview Actions */}
              <div className="mt-4 flex gap-3">
                <button className="flex-1 border-2 border-[#2E7D32] text-[#2E7D32] bg-transparent h-10 rounded-[10px] font-medium text-[14px] tracking-[0.2px] hover:bg-[#E8F5E8] transition-all duration-300">
                  Download PDF
                </button>
                <button className="flex-1 bg-[#E8F5E8] text-[#2E7D32] h-10 rounded-[10px] font-medium text-[14px] tracking-[0.2px] hover:bg-[#A5D6A7] transition-all duration-300">
                  Save Template
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen7State2MathWorksheetCustomization; 