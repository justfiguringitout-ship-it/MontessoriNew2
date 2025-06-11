import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, Eye, Heart, Share2, RefreshCw, Download, Star, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import SaveToCollectionModal from './Screen5State3SaveToCollection'; // Assuming this is the modal component

const Screen5State1ActivityResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);

  // Get generated activities from navigation state, or fall back to static examples
  const generatedActivities = location.state?.generatedActivities;
  
  const fallbackActivities = [
    {
      id: 1,
      title: "Rainbow Paper Sorting",
      duration: "25 minutes",
      difficulty: "Easy",
      description: "Create a colorful learning experience by sorting colored papers by hue, developing color recognition and fine motor skills.",
      materials: [
        { name: "Colored paper", available: true },
        { name: "Small baskets", available: true },
        { name: "Wooden blocks", available: true }
      ],
      learningObjectives: ["Color recognition", "Fine motor skills", "Categorization"],
      thumbnail: "🌈"
    },
    {
      id: 2,
      title: "Kitchen Science Lab",
      duration: "35 minutes",
      difficulty: "Medium",
      description: "Transform your kitchen into a science laboratory using common household items to explore basic chemistry concepts.",
      materials: [
        { name: "Measuring cups", available: true },
        { name: "Baking soda", available: false },
        { name: "Food coloring", available: true },
        { name: "Clear containers", available: true }
      ],
      learningObjectives: ["Scientific observation", "Measurement", "Cause and effect"],
      thumbnail: "⚗️"
    },
    {
      id: 3,
      title: "Block Architecture Studio",
      duration: "45 minutes",
      difficulty: "Medium",
      description: "Design and build structures using wooden blocks, fostering spatial awareness and engineering thinking.",
      materials: [
        { name: "Wooden blocks", available: true },
        { name: "Measuring tape", available: true },
        { name: "Drawing paper", available: true }
      ],
      learningObjectives: ["Spatial reasoning", "Problem solving", "Planning skills"],
      thumbnail: "🏗️"
    }
  ];

  // Use generated activities if available, otherwise use fallback examples
  const activities = generatedActivities || fallbackActivities;



  const handleStarClick = (starNumber) => {
    setRating(starNumber);
  };

  const handleStarHover = (starNumber) => {
    setHoveredStar(starNumber);
  };

  const displayRating = hoveredStar || rating;

  const handleGenerateNew = () => {
    // Navigate back to the input form to generate new activities
    navigate('/generate');
  };

  const handleSaveClick = (activity) => {
    setSelectedActivity(activity);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        12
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
      <div className="max-w-6xl mx-auto px-8 pt-12 pb-20">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#E8F5E8] rounded-full flex items-center justify-center">
              <CheckCircle className="text-[#388E3C]" size={24} />
            </div>
            <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] tracking-[-0.3px]">
              Your Custom Activities are Ready!
            </h1>
          </div>
          <p className="text-[18px] leading-[26px] text-[#5C5C5C] max-w-2xl mx-auto">
            Based on your household items and preferences, we've created three personalized Montessori activities perfect for your 4-year-old.
          </p>
        </div>

        {/* Activity Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_4px_16px_rgba(46,125,50,0.12)] border-2 border-[#E8F5E8] hover:shadow-[0_8px_24px_rgba(46,125,50,0.16)] hover:scale-[1.02] transition-all duration-300"
            >
              {/* Thumbnail */}
              <div className="w-full h-32 bg-[#E8F5E8] rounded-xl mb-4 flex items-center justify-center text-4xl">
                {activity.thumbnail}
              </div>

              {/* Activity Header */}
              <div className="mb-4">
                <h3 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-2 tracking-[-0.1px]">
                  {activity.title}
                </h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1 text-[14px] text-[#8C8C8C]">
                    <Clock size={14} />
                    {activity.duration}
                  </div>
                </div>
                <p className="text-[16px] leading-[24px] text-[#5C5C5C]">
                  {activity.description}
                </p>
              </div>

              {/* Materials List */}
              <div className="mb-4">
                <h4 className="text-[14px] font-medium text-[#2C2C2C] mb-2">Materials Needed:</h4>
                <ul className="space-y-1">
                  {activity.materials.map((material, index) => (
                    <li key={index} className="flex items-center gap-2 text-[14px]">
                      <CheckCircle 
                        className={material.available ? 'text-[#388E3C]' : 'text-[#E8E8E8]'} 
                        size={14} 
                      />
                      <span className={material.available ? 'text-[#2C2C2C]' : 'text-[#8C8C8C]'}>
                        {material.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Learning Objectives */}
              <div className="mb-6">
                <h4 className="text-[14px] font-medium text-[#2C2C2C] mb-2">Learning Focus:</h4>
                <div className="flex flex-wrap gap-2">
                  {activity.learningObjectives.map((objective, index) => (
                    <span 
                      key={index}
                      className="bg-[#66BB6A] bg-opacity-10 text-[#2E7D32] px-2 py-1 rounded-full text-[12px] font-medium"
                    >
                      {objective}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Actions */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <button className="bg-[#E8F5E8] text-[#2E7D32] h-10 px-3 rounded-[10px] font-medium text-[14px] tracking-[0.2px] hover:bg-[#A5D6A7] transition-all duration-300 flex items-center justify-center gap-2">
                    <Eye size={14} />
                    View Details
                  </button>
                  <button 
                    onClick={() => handleSaveClick(activity)}
                    className="bg-[#E8F5E8] text-[#2E7D32] h-10 px-3 rounded-[10px] font-medium text-[14px] tracking-[0.2px] hover:bg-[#A5D6A7] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Heart size={14} />
                    Save
                  </button>
                </div>
                <button className="w-full border border-[#2E7D32] text-[#2E7D32] bg-transparent h-10 rounded-[10px] font-medium text-[14px] tracking-[0.2px] hover:bg-[#E8F5E8] transition-all duration-300 flex items-center justify-center gap-2">
                  <Share2 size={14} />
                  Share Activity
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Action Bar */}
        <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] mb-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Rating Section */}
            <div className="flex items-center gap-4">
              <span className="text-[16px] font-medium text-[#2C2C2C]">How did we do?</span>
              <div 
                className="flex items-center gap-1"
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
                      size={24}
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
                <span className="text-[14px] text-[#8C8C8C]">
                  {rating === 5 ? 'Excellent!' : rating >= 4 ? 'Great!' : rating >= 3 ? 'Good!' : 'Thanks for feedback!'}
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button 
                onClick={handleGenerateNew}
                className="border-2 border-[#2E7D32] text-[#2E7D32] bg-transparent h-12 px-5 rounded-xl font-medium text-base tracking-[0.2px] hover:bg-[#E8F5E8] transition-all duration-300 flex items-center gap-2"
              >
                <RefreshCw size={16} />
                Generate New Activities
              </button>
              <button className="bg-[#2E7D32] text-[#FAFAFA] h-12 px-5 rounded-xl font-medium text-base tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300 flex items-center gap-2">
                <Download size={16} />
                Download All as PDF
              </button>
            </div>
          </div>
        </div>

        {/* Statistics & Next Steps */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Quick Stats */}
          <div className="bg-[#F9F9F7] rounded-2xl p-6">
            <h3 className="text-[18px] leading-[24px] font-medium text-[#2C2C2C] mb-4">
              📊 Generation Summary
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-[#5C5C5C]">Activities created</span>
                <span className="text-[14px] font-medium text-[#2E7D32]">3</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-[#5C5C5C]">Materials used</span>
                <span className="text-[14px] font-medium text-[#2E7D32]">8 of 10</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-[#5C5C5C]">Difficulty range</span>
                <span className="text-[14px] font-medium text-[#2E7D32]">Easy to Medium</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-[#5C5C5C]">Total learning time</span>
                <span className="text-[14px] font-medium text-[#2E7D32]">105 minutes</span>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-[#E8F5E8] rounded-2xl p-6">
            <h3 className="text-[18px] leading-[24px] font-medium text-[#2C2C2C] mb-4">
              🎯 What's Next?
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <TrendingUp className="text-[#2E7D32] mt-0.5" size={16} />
                <div>
                  <p className="text-[14px] font-medium text-[#2C2C2C]">Save to Collection</p>
                  <p className="text-[12px] text-[#8C8C8C]">Keep these activities organized for easy access</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <TrendingUp className="text-[#2E7D32] mt-0.5" size={16} />
                <div>
                  <p className="text-[14px] font-medium text-[#2C2C2C]">Try Kitchen Science Lab</p>
                  <p className="text-[12px] text-[#8C8C8C]">Perfect for tomorrow's learning session</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <TrendingUp className="text-[#2E7D32] mt-0.5" size={16} />
                <div>
                  <p className="text-[14px] font-medium text-[#2C2C2C]">Generate Worksheets</p>
                  <p className="text-[12px] text-[#8C8C8C]">Create matching worksheets for these activities</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <SaveToCollectionModal
          activity={selectedActivity}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default Screen5State1ActivityResults; 