import React, { useState } from 'react';
import { BookOpen, Search, Filter, Grid, List, Star, Heart, Bookmark, Loader } from 'lucide-react';

const Screen9State2SearchResults = () => {
  const [searchQuery] = useState('kitchen items');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(true);
  const [sortBy, setSortBy] = useState('relevance');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    contentType: ['activities', 'collections'],
    ageRange: [3, 8],
    difficulty: [],
    rating: 0,
    materials: []
  });

  const searchResults = [
    {
      id: 1,
      title: 'Kitchen Science Lab',
      description: 'Transform your kitchen into a science laboratory with simple experiments using common ingredients.',
      creator: 'ScienceMom',
      creatorId: 'SM_2847',
      rating: 4.8,
      reviewCount: 67,
      image: '🧪',
      tags: ['science', 'kitchen', 'experiments'],
      difficulty: 'Medium',
      ageRange: '5-8 years',
      materials: ['Baking soda', 'Vinegar', 'Food coloring', 'Measuring cups'],
      timeAgo: '2 days ago',
      saves: 234,
      isLiked: false,
      isSaved: true
    },
    {
      id: 2,
      title: 'Cooking Math Adventures',
      description: 'Learn fractions, measurements, and counting while cooking simple recipes together.',
      creator: 'MathChef',
      creatorId: 'MC_1923',
      rating: 4.9,
      reviewCount: 89,
      image: '👨‍🍳',
      tags: ['math', 'cooking', 'fractions'],
      difficulty: 'Easy',
      ageRange: '4-7 years',
      materials: ['Measuring cups', 'Ingredients', 'Recipe cards'],
      timeAgo: '1 week ago',
      saves: 189,
      isLiked: true,
      isSaved: false
    },
    {
      id: 3,
      title: 'Kitchen Tools Sorting',
      description: 'Practice categorization and fine motor skills by sorting kitchen utensils and tools.',
      creator: 'PracticalLife',
      creatorId: 'PL_5612',
      rating: 4.6,
      reviewCount: 34,
      image: '🥄',
      tags: ['sorting', 'fine motor', 'practical life'],
      difficulty: 'Easy',
      ageRange: '3-5 years',
      materials: ['Kitchen utensils', 'Sorting trays', 'Labels'],
      timeAgo: '3 days ago',
      saves: 156,
      isLiked: false,
      isSaved: false
    },
    {
      id: 4,
      title: 'Spice Sensory Exploration',
      description: 'Engage all senses while exploring different spices and their origins from around the world.',
      creator: 'SensoryPlay',
      creatorId: 'SP_7834',
      rating: 4.7,
      reviewCount: 45,
      image: '🌶️',
      tags: ['sensory', 'spices', 'geography'],
      difficulty: 'Easy',
      ageRange: '3-6 years',
      materials: ['Various spices', 'Small containers', 'Magnifying glass'],
      timeAgo: '5 days ago',
      saves: 98,
      isLiked: false,
      isSaved: true
    },
    {
      id: 5,
      title: 'Kitchen Garden Project',
      description: 'Start herbs and vegetables from kitchen scraps in this sustainable gardening activity.',
      creator: 'GreenThumb',
      creatorId: 'GT_4721',
      rating: 4.5,
      reviewCount: 23,
      image: '🌱',
      tags: ['gardening', 'sustainability', 'nature'],
      difficulty: 'Medium',
      ageRange: '4-8 years',
      materials: ['Kitchen scraps', 'Small pots', 'Soil', 'Water'],
      timeAgo: '1 week ago',
      saves: 142,
      isLiked: true,
      isSaved: false
    },
    {
      id: 6,
      title: 'Homemade Playdough Kitchen',
      description: 'Create colorful playdough using simple kitchen ingredients for endless creative play.',
      creator: 'CreativeKids',
      creatorId: 'CK_9156',
      rating: 4.8,
      reviewCount: 78,
      image: '🎨',
      tags: ['art', 'playdough', 'creative'],
      difficulty: 'Easy',
      ageRange: '2-6 years',
      materials: ['Flour', 'Salt', 'Oil', 'Food coloring'],
      timeAgo: '4 days ago',
      saves: 267,
      isLiked: false,
      isSaved: false
    }
  ];

  const filterOptions = {
    contentType: [
      { id: 'activities', label: 'Activities', count: 1247 },
      { id: 'collections', label: 'Collections', count: 89 },
      { id: 'worksheets', label: 'Worksheets', count: 234 }
    ],
    difficulty: [
      { id: 'easy', label: 'Easy', count: 892 },
      { id: 'medium', label: 'Medium', count: 345 },
      { id: 'hard', label: 'Hard', count: 123 }
    ],
    materials: [
      { id: 'kitchen', label: 'Kitchen items', count: 456 },
      { id: 'cardboard', label: 'Cardboard', count: 234 },
      { id: 'craft', label: 'Craft supplies', count: 567 },
      { id: 'outdoor', label: 'Outdoor items', count: 189 }
    ]
  };

  const handleFilterChange = (category, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value) 
        ? prev[category].filter(item => item !== value)
        : [...prev[category], value]
    }));
  };

  const loadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  const toggleSave = (activityId) => {
    // Handle save functionality
  };

  const toggleLike = (activityId) => {
    // Handle like functionality
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium z-30">
        23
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
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Generators
              </button>
              <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium">
                Community
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Account
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Search Header */}
      <div className="bg-[#FFFFFF] border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Search className="text-[#2E7D32]" size={24} />
              <div>
                <h1 className="text-[24px] font-bold text-[#2C2C2C]">Search Results</h1>
                <p className="text-[16px] text-[#5C5C5C]">
                  {searchResults.length} results for "{searchQuery}"
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* View Toggle */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
                    viewMode === 'grid' 
                      ? 'bg-[#2E7D32] text-white shadow-[0_2px_8px_rgba(46,125,50,0.24)]'
                      : 'bg-[#F8F9F8] text-[#8C8C8C] hover:text-[#2E7D32]'
                  }`}
                >
                  <Grid size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
                    viewMode === 'list' 
                      ? 'bg-[#2E7D32] text-white shadow-[0_2px_8px_rgba(46,125,50,0.24)]'
                      : 'bg-[#F8F9F8] text-[#8C8C8C] hover:text-[#2E7D32]'
                  }`}
                >
                  <List size={16} />
                </button>
              </div>

              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 px-3 rounded-lg border border-[#E8E8E8] focus:border-[#2E7D32] bg-[#FFFFFF] text-[#2C2C2C] outline-none"
              >
                <option value="relevance">Most Relevant</option>
                <option value="rating">Highest Rated</option>
                <option value="recent">Most Recent</option>
                <option value="popular">Most Popular</option>
              </select>

              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200 ${
                  showFilters 
                    ? 'bg-[#2E7D32] text-white border-[#2E7D32]'
                    : 'bg-[#FFFFFF] text-[#2E7D32] border-[#2E7D32] hover:bg-[#E8F5E8]'
                }`}
              >
                <Filter size={16} />
                Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="flex gap-8">
          {/* Filter Sidebar */}
          {showFilters && (
            <div className="w-80 flex-shrink-0">
              <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] sticky top-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-[18px] font-medium text-[#2C2C2C]">Filters</h3>
                  <button className="text-[14px] text-[#66BB6A] hover:text-[#2E7D32] transition-colors">
                    Clear All
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Content Type */}
                  <div>
                    <h4 className="text-[14px] font-medium text-[#2C2C2C] mb-3">Content Type</h4>
                    <div className="space-y-2">
                      {filterOptions.contentType.map((option) => (
                        <label key={option.id} className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedFilters.contentType.includes(option.id)}
                            onChange={() => handleFilterChange('contentType', option.id)}
                            className="w-4 h-4 text-[#2E7D32] rounded border-[#CCCCCC] focus:ring-[#2E7D32]"
                          />
                          <span className="text-[14px] text-[#2C2C2C] flex-1">{option.label}</span>
                          <span className="text-[12px] text-[#8C8C8C]">{option.count}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Age Range */}
                  <div>
                    <h4 className="text-[14px] font-medium text-[#2C2C2C] mb-3">Age Range</h4>
                    <div className="px-3">
                      <div className="flex items-center justify-between text-[12px] text-[#8C8C8C] mb-2">
                        <span>2 years</span>
                        <span>8+ years</span>
                      </div>
                      <div className="w-full h-2 bg-[#E8E8E8] rounded-full relative">
                        <div 
                          className="absolute h-2 bg-[#2E7D32] rounded-full"
                          style={{ left: '16.67%', width: '50%' }}
                        ></div>
                        <div 
                          className="absolute w-4 h-4 bg-[#2E7D32] rounded-full border-2 border-white shadow-sm -mt-1"
                          style={{ left: 'calc(16.67% - 8px)' }}
                        ></div>
                        <div 
                          className="absolute w-4 h-4 bg-[#2E7D32] rounded-full border-2 border-white shadow-sm -mt-1"
                          style={{ left: 'calc(66.67% - 8px)' }}
                        ></div>
                      </div>
                      <div className="flex items-center justify-center gap-2 mt-2 text-[12px] text-[#5C5C5C]">
                        <span>3-8 years</span>
                      </div>
                    </div>
                  </div>

                  {/* Difficulty */}
                  <div>
                    <h4 className="text-[14px] font-medium text-[#2C2C2C] mb-3">Difficulty Level</h4>
                    <div className="space-y-2">
                      {filterOptions.difficulty.map((option) => (
                        <label key={option.id} className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedFilters.difficulty.includes(option.id)}
                            onChange={() => handleFilterChange('difficulty', option.id)}
                            className="w-4 h-4 text-[#2E7D32] rounded border-[#CCCCCC] focus:ring-[#2E7D32]"
                          />
                          <span className="text-[14px] text-[#2C2C2C] flex-1 capitalize">{option.label}</span>
                          <span className="text-[12px] text-[#8C8C8C]">{option.count}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Rating Filter */}
                  <div>
                    <h4 className="text-[14px] font-medium text-[#2C2C2C] mb-3">Minimum Rating</h4>
                    <div className="space-y-2">
                      {[4, 3, 2, 1].map((rating) => (
                        <label key={rating} className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="radio"
                            name="rating"
                            checked={selectedFilters.rating === rating}
                            onChange={() => setSelectedFilters(prev => ({ ...prev, rating }))}
                            className="w-4 h-4 text-[#2E7D32] border-[#CCCCCC] focus:ring-[#2E7D32]"
                          />
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                size={12}
                                className={`${
                                  star <= rating
                                    ? 'text-[#FFA726] fill-current'
                                    : 'text-[#E8E8E8]'
                                }`}
                              />
                            ))}
                            <span className="text-[14px] text-[#2C2C2C] ml-1">& up</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Materials */}
                  <div>
                    <h4 className="text-[14px] font-medium text-[#2C2C2C] mb-3">Materials Needed</h4>
                    <div className="space-y-2">
                      {filterOptions.materials.map((option) => (
                        <label key={option.id} className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedFilters.materials.includes(option.id)}
                            onChange={() => handleFilterChange('materials', option.id)}
                            className="w-4 h-4 text-[#2E7D32] rounded border-[#CCCCCC] focus:ring-[#2E7D32]"
                          />
                          <span className="text-[14px] text-[#2C2C2C] flex-1">{option.label}</span>
                          <span className="text-[12px] text-[#8C8C8C]">{option.count}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Results Area */}
          <div className="flex-1">
            {viewMode === 'grid' ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchResults.map((result) => (
                  <div
                    key={result.id}
                    className="bg-[#FFFFFF] rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] hover:scale-[1.02] transition-all duration-300 group cursor-pointer"
                  >
                    {/* Image/Icon */}
                    <div className="aspect-video bg-gradient-to-br from-[#E8F5E8] to-[#F5F6F4] flex items-center justify-center text-4xl relative">
                      {result.image}
                      <div className="absolute top-3 right-3 flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleLike(result.id);
                          }}
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                            result.isLiked 
                              ? 'bg-[#D84315] text-white' 
                              : 'bg-white bg-opacity-80 text-[#8C8C8C] hover:text-[#D84315]'
                          }`}
                        >
                          <Heart size={14} className={result.isLiked ? 'fill-current' : ''} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSave(result.id);
                          }}
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                            result.isSaved 
                              ? 'bg-[#2E7D32] text-white' 
                              : 'bg-white bg-opacity-80 text-[#8C8C8C] hover:text-[#2E7D32]'
                          }`}
                        >
                          <Bookmark size={14} className={result.isSaved ? 'fill-current' : ''} />
                        </button>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-[16px] font-medium text-[#2C2C2C] line-clamp-2 group-hover:text-[#2E7D32] transition-colors">
                          {result.title}
                        </h3>
                      </div>
                      
                      <p className="text-[14px] text-[#8C8C8C] line-clamp-2 mb-3">
                        {result.description}
                      </p>

                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1">
                          <Star className="text-[#FFA726] fill-current" size={14} />
                          <span className="text-[14px] font-medium text-[#2C2C2C]">{result.rating}</span>
                        </div>
                        <span className="text-[12px] text-[#8C8C8C]">({result.reviewCount} reviews)</span>
                        <span className="text-[12px] text-[#8C8C8C]">•</span>
                        <span className="text-[12px] text-[#8C8C8C]">{result.difficulty}</span>
                      </div>

                      <div className="flex items-center justify-between text-[12px] text-[#8C8C8C]">
                        <span>by {result.creator}</span>
                        <span>{result.saves} saves</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {searchResults.map((result) => (
                  <div
                    key={result.id}
                    className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] transition-all duration-300 group cursor-pointer"
                  >
                    <div className="flex gap-6">
                      {/* Image */}
                      <div className="w-24 h-24 bg-gradient-to-br from-[#E8F5E8] to-[#F5F6F4] rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                        {result.image}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-[18px] font-medium text-[#2C2C2C] group-hover:text-[#2E7D32] transition-colors">
                            {result.title}
                          </h3>
                          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleLike(result.id);
                              }}
                              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                                result.isLiked 
                                  ? 'bg-[#FFE8E8] text-[#D84315]' 
                                  : 'bg-[#F8F9F8] text-[#8C8C8C] hover:text-[#D84315]'
                              }`}
                            >
                              <Heart size={14} className={result.isLiked ? 'fill-current' : ''} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleSave(result.id);
                              }}
                              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                                result.isSaved 
                                  ? 'bg-[#E8F5E8] text-[#2E7D32]' 
                                  : 'bg-[#F8F9F8] text-[#8C8C8C] hover:text-[#2E7D32]'
                              }`}
                            >
                              <Bookmark size={14} className={result.isSaved ? 'fill-current' : ''} />
                            </button>
                          </div>
                        </div>
                        
                        <p className="text-[14px] text-[#8C8C8C] mb-3 line-clamp-2">
                          {result.description}
                        </p>

                        <div className="flex items-center gap-4 mb-2">
                          <div className="flex items-center gap-1">
                            <Star className="text-[#FFA726] fill-current" size={14} />
                            <span className="text-[14px] font-medium text-[#2C2C2C]">{result.rating}</span>
                            <span className="text-[12px] text-[#8C8C8C]">({result.reviewCount})</span>
                          </div>
                          <span className="text-[12px] text-[#8C8C8C]">{result.difficulty}</span>
                          <span className="text-[12px] text-[#8C8C8C]">{result.ageRange}</span>
                          <span className="text-[12px] text-[#8C8C8C]">{result.saves} saves</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-[12px] text-[#8C8C8C]">by {result.creator} • {result.timeAgo}</span>
                          <div className="flex flex-wrap gap-1">
                            {result.tags.slice(0, 3).map((tag, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-[#E8F5E8] text-[#2E7D32] rounded-full text-[10px] font-medium"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Load More */}
            <div className="mt-12 text-center">
              <button
                onClick={loadMore}
                disabled={isLoading}
                className="bg-[#2E7D32] text-[#FAFAFA] h-12 px-8 rounded-xl font-medium text-base tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300 flex items-center gap-2 mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader className="animate-spin" size={16} />
                    Loading more results...
                  </>
                ) : (
                  'Load More Results'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen9State2SearchResults; 