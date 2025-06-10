import React, { useState, useEffect } from 'react';
import { BookOpen, Download, Heart, Share2, RotateCcw, Star, ZoomIn, Eye, Clock, FileText, CheckCircle } from 'lucide-react';

const Screen7State3GenerationComplete = () => {
  const [rating, setRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [showCelebration, setShowCelebration] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isSaved, setIsSaved] = useState(false);

  const worksheet = {
    title: 'ook Word Family',
    type: 'Word Worksheet',
    createdAt: new Date().toLocaleString(),
    fileSize: '1.2 MB',
    pageCount: 1,
    wordCount: 6
  };

  const similarContent = [
    {
      id: 1,
      title: '-an Word Family Practice',
      type: 'Word Worksheet',
      difficulty: 'Easy',
      thumbnail: '📝',
      downloads: 45
    },
    {
      id: 2,
      title: 'Simple Addition to 10',
      type: 'Math Worksheet',
      difficulty: 'Easy',
      thumbnail: '🔢',
      downloads: 32
    },
    {
      id: 3,
      title: 'Letter Tracing A-E',
      type: 'Word Worksheet',
      difficulty: 'Easy',
      thumbnail: '✏️',
      downloads: 67
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowCelebration(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleStarClick = (starNumber) => {
    setRating(starNumber);
  };

  const handleStarHover = (starNumber) => {
    setHoveredStar(starNumber);
  };

  const displayRating = hoveredStar || rating;

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter'] relative">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium z-30">
        19
      </div>

      {/* Celebration Animation */}
      {showCelebration && (
        <div className="fixed inset-0 pointer-events-none z-20">
          <div className="absolute top-1/4 left-1/4 animate-bounce">
            <div className="w-2 h-2 bg-[#388E3C] rounded-full animate-pulse"></div>
          </div>
          <div className="absolute top-1/3 right-1/3 animate-bounce" style={{animationDelay: '0.5s'}}>
            <div className="w-3 h-3 bg-[#66BB6A] rounded-full animate-pulse"></div>
          </div>
          <div className="absolute bottom-1/3 left-1/3 animate-bounce" style={{animationDelay: '1s'}}>
            <div className="w-2 h-2 bg-[#A5D6A7] rounded-full animate-pulse"></div>
          </div>
          <div className="absolute top-1/2 right-1/4 animate-bounce" style={{animationDelay: '1.5s'}}>
            <div className="w-4 h-4 bg-[#388E3C] rounded-full animate-pulse"></div>
          </div>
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
      <div className="max-w-7xl mx-auto px-8 pt-12 pb-20 relative z-10">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 bg-[#E8F5E8] rounded-full flex items-center justify-center animate-pulse">
              <CheckCircle className="text-[#388E3C]" size={32} />
            </div>
            <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] tracking-[-0.3px]">
              Your Worksheet is Ready!
            </h1>
          </div>
          <p className="text-[18px] leading-[26px] text-[#5C5C5C] max-w-2xl mx-auto">
            Your custom {worksheet.title} has been generated successfully. Download, save, or share it with others.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Preview Area */}
          <div className="lg:col-span-2">
            {/* File Information */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#E8F5E8] rounded-xl flex items-center justify-center">
                    <FileText className="text-[#2E7D32]" size={24} />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-medium text-[#2C2C2C]">{worksheet.title}</h3>
                    <p className="text-[14px] text-[#8C8C8C]">{worksheet.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setZoomLevel(Math.min(200, zoomLevel + 25))}
                    className="w-8 h-8 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#E8F5E8] transition-colors"
                  >
                    <ZoomIn size={14} />
                  </button>
                  <span className="text-[12px] text-[#8C8C8C] min-w-[3rem] text-center">{zoomLevel}%</span>
                  <button
                    onClick={() => setZoomLevel(Math.max(50, zoomLevel - 25))}
                    className="w-8 h-8 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#E8F5E8] transition-colors"
                  >
                    <Eye size={14} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-[16px] font-semibold text-[#2E7D32]">{worksheet.pageCount}</div>
                  <div className="text-[12px] text-[#8C8C8C]">Page</div>
                </div>
                <div>
                  <div className="text-[16px] font-semibold text-[#2E7D32]">{worksheet.fileSize}</div>
                  <div className="text-[12px] text-[#8C8C8C]">File Size</div>
                </div>
                <div>
                  <div className="text-[16px] font-semibold text-[#2E7D32]">{worksheet.wordCount}</div>
                  <div className="text-[12px] text-[#8C8C8C]">Words</div>
                </div>
              </div>
            </div>

            {/* Large Preview */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[18px] font-medium text-[#2C2C2C]">Worksheet Preview</h3>
                <div className="flex items-center gap-2 text-[12px] text-[#8C8C8C]">
                  <Clock size={12} />
                  Created {worksheet.createdAt}
                </div>
              </div>

              {/* Preview Area */}
              <div 
                className="border border-[#E8E8E8] rounded-lg p-8 bg-[#FAFAFA] min-h-[600px] overflow-auto transition-transform duration-300"
                style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top left' }}
              >
                {/* Worksheet Header */}
                <div className="text-center mb-8">
                  <div className="mb-4">
                    <div className="text-[14px] text-[#8C8C8C] mb-1">Name: ________________</div>
                  </div>
                  <h2 className="text-[24px] font-bold text-[#2C2C2C] mb-2">
                    {worksheet.title}
                  </h2>
                  <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-4">
                    Read, Trace, and Write
                  </h3>
                  <p className="text-[14px] text-[#5C5C5C] mb-6 max-w-lg mx-auto">
                    Read the word on first line, trace the word. Then, write the word on the right.
                  </p>
                  <div className="w-32 h-0.5 bg-[#2C2C2C] mx-auto"></div>
                </div>

                {/* Word Family Practice - 3 Column Layout */}
                <div className="space-y-4 max-w-2xl mx-auto">
                  {['book', 'cook', 'hook', 'look', 'took', 'shook'].map((word, index) => (
                    <div key={index} className="flex items-center gap-6 py-2">
                      {/* Number */}
                      <div className="w-6 flex-shrink-0">
                        <span className="text-[16px] font-medium text-[#2C2C2C]">{index + 1}</span>
                      </div>
                      
                      {/* Column 1: Read */}
                      <div className="flex-1">
                        <div className="text-[18px] font-medium text-[#2C2C2C] py-2">
                          {word}
                        </div>
                      </div>
                      
                      {/* Column 2: Trace */}
                      <div className="flex-1">
                        <div 
                          className="text-[18px] text-[#8C8C8C] py-2 tracking-wider"
                          style={{
                            fontFamily: 'Arial, sans-serif',
                            textShadow: '1px 1px 0px #E8E8E8',
                            borderBottom: '2px dotted #CCCCCC'
                          }}
                        >
                          {word}
                        </div>
                      </div>
                      
                      {/* Column 3: Write */}
                      <div className="flex-1">
                        <div className="py-2">
                          <div className="border-b-2 border-[#CCCCCC] h-8"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 pt-4 border-t border-[#E8E8E8] text-center">
                  <p className="text-[12px] text-[#8C8C8C]">
                    Generated with Montessori Activities
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button className="bg-[#2E7D32] text-[#FAFAFA] h-12 rounded-xl font-medium text-base tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300 flex items-center justify-center gap-2">
                  <Download size={16} />
                  Download PDF
                </button>
                
                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className={`h-12 rounded-xl font-medium text-base tracking-[0.2px] transition-all duration-300 flex items-center justify-center gap-2 ${
                    isSaved 
                      ? 'bg-[#388E3C] text-white shadow-[0_2px_8px_rgba(56,142,60,0.16)]' 
                      : 'border-2 border-[#2E7D32] text-[#2E7D32] bg-transparent hover:bg-[#E8F5E8]'
                  }`}
                >
                  <Heart size={16} className={isSaved ? 'fill-current' : ''} />
                  {isSaved ? 'Saved!' : 'Save'}
                </button>
                
                <button className="border-2 border-[#2E7D32] text-[#2E7D32] bg-transparent h-12 rounded-xl font-medium text-base tracking-[0.2px] hover:bg-[#E8F5E8] transition-all duration-300 flex items-center justify-center gap-2">
                  <Share2 size={16} />
                  Share
                </button>
                
                <button className="bg-[#E8F5E8] text-[#2E7D32] h-12 rounded-xl font-medium text-base tracking-[0.2px] hover:bg-[#A5D6A7] transition-all duration-300 flex items-center justify-center gap-2">
                  <RotateCcw size={16} />
                  Generate Another
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quality Rating */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-4">Rate This Worksheet</h3>
              <div className="text-center">
                <div 
                  className="flex items-center justify-center gap-1 mb-3"
                  onMouseLeave={() => setHoveredStar(0)}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => handleStarClick(star)}
                      onMouseEnter={() => handleStarHover(star)}
                      className="transition-colors duration-200"
                    >
                      <Star
                        size={28}
                        className={`${
                          star <= displayRating
                            ? 'text-[#FFA726] fill-current'
                            : 'text-[#E8E8E8]'
                        } hover:scale-110 transition-transform duration-200`}
                      />
                    </button>
                  ))}
                </div>
                {rating > 0 && (
                  <p className="text-[14px] text-[#5C5C5C]">
                    {rating === 5 ? 'Perfect!' : rating >= 4 ? 'Great quality!' : rating >= 3 ? 'Good work!' : 'Thanks for feedback!'}
                  </p>
                )}
              </div>
            </div>

            {/* Similar Content */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-4">You might also like</h3>
              <div className="space-y-4">
                {similarContent.map((item) => (
                  <div key={item.id} className="group cursor-pointer">
                    <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F8F9F8] transition-colors duration-200">
                      <div className="w-10 h-10 bg-[#E8F5E8] rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                        {item.thumbnail}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[14px] font-medium text-[#2C2C2C] truncate group-hover:text-[#2E7D32] transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-[12px] text-[#8C8C8C] mb-1">{item.type} • {item.difficulty}</p>
                        <div className="flex items-center justify-between text-[12px] text-[#8C8C8C]">
                          <span>Similar difficulty</span>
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
                View More Suggestions →
              </button>
            </div>

            {/* Generation Statistics */}
            <div className="bg-[#F9F9F7] rounded-2xl p-6">
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-4">📈 Your Progress</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[#5C5C5C]">Worksheets created</span>
                  <span className="text-[14px] font-medium text-[#2E7D32]">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[#5C5C5C]">Total downloads</span>
                  <span className="text-[14px] font-medium text-[#2E7D32]">89</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[#5C5C5C]">Average rating</span>
                  <span className="text-[14px] font-medium text-[#2E7D32]">4.7 ⭐</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen7State3GenerationComplete; 