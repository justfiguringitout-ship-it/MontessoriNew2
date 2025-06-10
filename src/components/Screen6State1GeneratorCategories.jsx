import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, FileText, Calculator, Palette, Sparkles, Clock, Download } from 'lucide-react';

const Screen6State1GeneratorCategories = () => {
  const navigate = useNavigate();

  const categories = [
    {
      id: 'word-worksheets',
      title: 'Word Worksheets',
      description: 'Create custom worksheets for word families, sight words, letter recognition, and vocabulary building.',
      icon: <FileText size={48} className="text-[#42A5F5]" />,
      color: '#42A5F5',
      examples: ['Word Family Practice', 'Sight Word Sheets', 'Letter Tracing'],
      recentCount: 12,
      path: '/generators/word-worksheets/customize'
    },
    {
      id: 'math-worksheets', 
      title: 'Math Worksheets',
      description: 'Generate age-appropriate math activities including counting, addition, subtraction, and pattern recognition.',
      icon: <Calculator size={48} className="text-[#66BB6A]" />,
      color: '#66BB6A',
      examples: ['Counting Practice', 'Simple Addition', 'Shape Patterns'],
      recentCount: 8,
      path: '/generators/math-worksheets/customize'
    },
    {
      id: 'coloring-pages',
      title: 'Coloring Pages',
      description: 'Design educational coloring pages with letters, numbers, shapes, and themed illustrations.',
      icon: <Palette size={48} className="text-[#FFA726]" />,
      color: '#FFA726',
      examples: ['Alphabet Coloring', 'Number Art', 'Nature Themes'],
      recentCount: 15,
      path: '/generators/coloring/customize'
    }
  ];

  const recentGenerations = [
    {
      id: 1,
      title: 'Sight Words - Set 1',
      type: 'Word Worksheet',
      timestamp: '2 hours ago',
      thumbnail: '📝',
      downloads: 3
    },
    {
      id: 2,
      title: 'Addition to 10',
      type: 'Math Worksheet',
      timestamp: '1 day ago',
      thumbnail: '🔢',
      downloads: 7
    },
    {
      id: 3,
      title: 'Ocean Animals',
      type: 'Coloring Page',
      timestamp: '2 days ago',
      thumbnail: '🎨',
      downloads: 12
    },
    {
      id: 4,
      title: 'Letter Tracing A-F',
      type: 'Word Worksheet',
      timestamp: '3 days ago',
      thumbnail: '✏️',
      downloads: 5
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        15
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
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {/* Page Header */}
            <div className="mb-12">
              <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] mb-4 tracking-[-0.3px]">
                Educational Content Generators
              </h1>
              <p className="text-[18px] leading-[26px] text-[#5C5C5C] max-w-3xl">
                Create custom worksheets, activities, and educational content tailored to your child's learning needs. 
                Each generator uses Montessori principles to ensure age-appropriate and engaging content.
              </p>
            </div>

            {/* Category Grid */}
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_4px_16px_rgba(46,125,50,0.12)] border-2 border-[#E8F5E8] hover:shadow-[0_8px_24px_rgba(46,125,50,0.16)] hover:scale-[1.02] transition-all duration-300 cursor-pointer group"
                >
                  {/* Icon and Header */}
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 mx-auto mb-4 bg-[#F8F9F8] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      {category.icon}
                    </div>
                    <h3 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-2 tracking-[-0.1px]">
                      {category.title}
                    </h3>
                    <p className="text-[16px] leading-[24px] text-[#5C5C5C]">
                      {category.description}
                    </p>
                  </div>

                  {/* Examples */}
                  <div className="mb-6">
                    <h4 className="text-[14px] font-medium text-[#2C2C2C] mb-3">Examples:</h4>
                    <div className="space-y-2">
                      {category.examples.map((example, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: category.color }}></div>
                          <span className="text-[14px] text-[#5C5C5C]">{example}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <button 
                      onClick={() => navigate(category.path)}
                      className="w-full bg-[#2E7D32] text-[#FAFAFA] h-12 rounded-xl font-medium text-base tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300">
                      Create {category.title}
                    </button>
                    <button className="w-full bg-[#E8F5E8] text-[#2E7D32] h-10 rounded-[10px] font-medium text-[14px] tracking-[0.2px] hover:bg-[#A5D6A7] transition-all duration-300 flex items-center justify-center gap-2">
                      <Sparkles size={16} />
                      Generate Random
                    </button>
                  </div>

                  {/* Recent Count */}
                  <div className="mt-4 pt-4 border-t border-[#E8E8E8]">
                    <p className="text-[12px] text-[#8C8C8C] text-center">
                      {category.recentCount} recently created
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="bg-[#E8F5E8] rounded-2xl p-6">
              <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-4">📊 Your Generation Statistics</h3>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-[24px] font-bold text-[#2E7D32] mb-1">35</div>
                  <div className="text-[14px] text-[#5C5C5C]">Total Generated</div>
                </div>
                <div className="text-center">
                  <div className="text-[24px] font-bold text-[#2E7D32] mb-1">127</div>
                  <div className="text-[14px] text-[#5C5C5C]">Downloads</div>
                </div>
                <div className="text-center">
                  <div className="text-[24px] font-bold text-[#2E7D32] mb-1">4.8</div>
                  <div className="text-[14px] text-[#5C5C5C]">Avg Rating</div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Recent Generations */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[18px] font-medium text-[#2C2C2C]">Recent Generations</h3>
                <Clock className="text-[#8C8C8C]" size={16} />
              </div>
              
              <div className="space-y-4">
                {recentGenerations.map((item) => (
                  <div key={item.id} className="group cursor-pointer">
                    <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F8F9F8] transition-colors duration-200">
                      <div className="w-10 h-10 bg-[#E8F5E8] rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                        {item.thumbnail}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[14px] font-medium text-[#2C2C2C] truncate group-hover:text-[#2E7D32] transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-[12px] text-[#8C8C8C] mb-1">{item.type}</p>
                        <div className="flex items-center justify-between text-[12px] text-[#8C8C8C]">
                          <span>{item.timestamp}</span>
                          <div className="flex items-center gap-1">
                            <Download size={10} />
                            {item.downloads}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-[14px] font-medium">
                View All Generations →
              </button>
            </div>

            {/* Quick Tips */}
            <div className="bg-[#F9F9F7] rounded-2xl p-6">
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-4">💡 Quick Tips</h3>
              <ul className="space-y-3 text-[14px] text-[#5C5C5C]">
                <li className="flex items-start gap-2">
                  <span className="text-[#66BB6A] mt-0.5">•</span>
                  Start with simple worksheets and gradually increase difficulty
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#66BB6A] mt-0.5">•</span>
                  Include visual elements to engage younger learners
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#66BB6A] mt-0.5">•</span>
                  Save successful configurations for quick regeneration
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#66BB6A] mt-0.5">•</span>
                  Use the random generator for inspiration
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen6State1GeneratorCategories; 