import React, { useState } from 'react';
import { BookOpen, Search, TrendingUp, Users, Heart, Star, ChevronLeft, ChevronRight, Grid } from 'lucide-react';

const Screen9State1DiscoveryDashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTrendingIndex, setCurrentTrendingIndex] = useState(0);

  const trendingActivities = [
    {
      id: 1,
      title: 'Rainbow Rice Sensory Bin',
      image: '🌈',
      creator: 'MontessoriMom23',
      rating: 4.8,
      saves: 234,
      description: 'Colorful sensory exploration with household rice'
    },
    {
      id: 2,
      title: 'Kitchen Science Experiments',
      image: '🧪',
      creator: 'ScienceDad',
      rating: 4.9,
      saves: 189,
      description: 'Simple chemistry using kitchen ingredients'
    },
    {
      id: 3,
      title: 'Paper Plate Sundial',
      image: '🌞',
      creator: 'TeacherSarah',
      rating: 4.7,
      saves: 156,
      description: 'Learn about time and shadows outdoors'
    },
    {
      id: 4,
      title: 'Sock Sorting Math Game',
      image: '🧦',
      creator: 'HomeschoolHero',
      rating: 4.6,
      saves: 142,
      description: 'Pattern recognition and counting practice'
    }
  ];

  const categories = [
    { name: 'Arts & Crafts', icon: '🎨', count: 1247, color: '#E8F5E8' },
    { name: 'Science', icon: '🔬', count: 892, color: '#E3F2FD' },
    { name: 'Mathematics', icon: '📊', count: 756, color: '#FFF3E0' },
    { name: 'Language', icon: '📚', count: 643, color: '#F3E5F5' },
    { name: 'Sensory Play', icon: '🤲', count: 589, color: '#E8F5E8' },
    { name: 'Music & Movement', icon: '🎵', count: 432, color: '#E0F2F1' },
    { name: 'Practical Life', icon: '🏠', count: 378, color: '#FFF8E1' },
    { name: 'Nature Study', icon: '🌿', count: 324, color: '#E8F5E8' }
  ];

  const recentlyAdded = [
    {
      id: 1,
      title: 'DIY Magnetic Letters',
      creator: 'CraftMama',
      timeAgo: '2 hours ago',
      rating: 4.5,
      materials: ['Foam letters', 'Magnets', 'Hot glue']
    },
    {
      id: 2,
      title: 'Balloon Powered Car',
      creator: 'PhysicsFun',
      timeAgo: '4 hours ago',
      rating: 4.7,
      materials: ['Balloon', 'Bottle', 'Wheels']
    },
    {
      id: 3,
      title: 'Texture Matching Game',
      creator: 'SensoryMom',
      timeAgo: '6 hours ago',
      rating: 4.6,
      materials: ['Fabric scraps', 'Cardboard', 'Glue']
    }
  ];

  const popularCollections = [
    {
      id: 1,
      title: 'Rainy Day Activities',
      creator: 'IndoorFun',
      count: 24,
      subscribers: 1.2,
      preview: ['🌧️', '🎨', '📚']
    },
    {
      id: 2,
      title: 'Kitchen Chemistry',
      creator: 'ScienceKitchen',
      count: 18,
      subscribers: 0.8,
      preview: ['🧪', '🥄', '🌋']
    },
    {
      id: 3,
      title: 'Toddler Favorites',
      creator: 'ToddlerLife',
      count: 32,
      subscribers: 2.1,
      preview: ['👶', '🧸', '🎈']
    }
  ];

  const searchSuggestions = [
    'kitchen items', 'cardboard', 'water play', 'fine motor', 'outdoor', 'recyclables'
  ];

  const recommendedActivities = [
    {
      id: 1,
      title: 'Button Sorting Tray',
      image: '🔘',
      rating: 4.8,
      difficulty: 'Easy',
      ageRange: '3-5 years'
    },
    {
      id: 2,
      title: 'Ice Cube Painting',
      image: '🧊',
      rating: 4.6,
      difficulty: 'Easy',
      ageRange: '2-4 years'
    },
    {
      id: 3,
      title: 'Homemade Playdough',
      image: '🎭',
      rating: 4.9,
      difficulty: 'Medium',
      ageRange: '3-6 years'
    }
  ];

  const nextTrending = () => {
    setCurrentTrendingIndex((prev) => 
      prev + 1 >= trendingActivities.length ? 0 : prev + 1
    );
  };

  const prevTrending = () => {
    setCurrentTrendingIndex((prev) => 
      prev - 1 < 0 ? trendingActivities.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium z-30">
        22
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

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#E8F5E8] to-[#F5F6F4] py-16">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h1 className="text-[36px] leading-[44px] font-bold text-[#2C2C2C] mb-4 tracking-[-0.5px]">
            Discover Amazing Activities
          </h1>
          <p className="text-[18px] leading-[26px] text-[#5C5C5C] mb-8 max-w-2xl mx-auto">
            Find creative Montessori activities shared by parents and teachers worldwide. 
            Use what you have at home to create meaningful learning experiences.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#8C8C8C]" size={20} />
            <input
              type="text"
              placeholder="Find activities using household items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 pl-12 pr-6 rounded-2xl border-2 border-[#E8E8E8] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none text-lg"
            />
          </div>

          {/* Search Suggestions */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {searchSuggestions.map((suggestion, index) => (
              <button
                key={index}
                className="px-4 py-2 bg-[#FFFFFF] text-[#2E7D32] rounded-full text-sm font-medium border border-[#E8F5E8] hover:bg-[#E8F5E8] transition-colors duration-200"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-12">
            {/* Trending Section */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <TrendingUp className="text-[#FFA726]" size={24} />
                  <h2 className="text-[26px] leading-[32px] font-semibold text-[#2C2C2C] tracking-[-0.2px]">
                    Trending Now
                  </h2>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={prevTrending}
                    className="w-10 h-10 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#E8F5E8] transition-colors"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={nextTrending}
                    className="w-10 h-10 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#E8F5E8] transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {trendingActivities.slice(currentTrendingIndex, currentTrendingIndex + 3).map((activity) => (
                  <div
                    key={activity.id}
                    className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_4px_16px_rgba(46,125,50,0.12)] border-2 border-[#E8F5E8] hover:shadow-[0_8px_24px_rgba(46,125,50,0.16)] hover:scale-[1.02] transition-all duration-300 group cursor-pointer"
                  >
                    <div className="text-center mb-4">
                      <div className="text-4xl mb-3">{activity.image}</div>
                      <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-2">{activity.title}</h3>
                      <p className="text-[14px] text-[#8C8C8C] mb-3">{activity.description}</p>
                      <div className="flex items-center justify-center gap-4 text-sm text-[#5C5C5C]">
                        <div className="flex items-center gap-1">
                          <Star className="text-[#FFA726] fill-current" size={14} />
                          {activity.rating}
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="text-[#D84315]" size={14} />
                          {activity.saves}
                        </div>
                      </div>
                    </div>
                    <div className="text-center text-[12px] text-[#8C8C8C]">
                      by {activity.creator}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Category Browse */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Grid className="text-[#2E7D32]" size={24} />
                <h2 className="text-[26px] leading-[32px] font-semibold text-[#2C2C2C] tracking-[-0.2px]">
                  Browse Categories
                </h2>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {categories.map((category, index) => (
                  <div
                    key={index}
                    className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] hover:scale-[1.02] transition-all duration-300 cursor-pointer group"
                  >
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: category.color }}
                    >
                      {category.icon}
                    </div>
                    <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-1">{category.name}</h3>
                    <p className="text-[14px] text-[#8C8C8C]">{category.count} activities</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Recommended for You */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Users className="text-[#66BB6A]" size={24} />
                <h2 className="text-[26px] leading-[32px] font-semibold text-[#2C2C2C] tracking-[-0.2px]">
                  Recommended for You
                </h2>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {recommendedActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="bg-[#F5F6F4] rounded-2xl p-6 shadow-[0_2px_6px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                  >
                    <div className="text-center mb-4">
                      <div className="text-3xl mb-3">{activity.image}</div>
                      <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-2">{activity.title}</h3>
                      <div className="flex items-center justify-center gap-4 text-sm text-[#5C5C5C]">
                        <div className="flex items-center gap-1">
                          <Star className="text-[#FFA726] fill-current" size={12} />
                          {activity.rating}
                        </div>
                        <span>{activity.difficulty}</span>
                        <span>{activity.ageRange}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recently Added */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-4">Recently Added</h3>
              <div className="space-y-4">
                {recentlyAdded.map((activity) => (
                  <div key={activity.id} className="group cursor-pointer">
                    <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F8F9F8] transition-colors duration-200">
                      <div className="w-10 h-10 bg-[#E8F5E8] rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                        🆕
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[14px] font-medium text-[#2C2C2C] truncate group-hover:text-[#2E7D32] transition-colors">
                          {activity.title}
                        </h4>
                        <p className="text-[12px] text-[#8C8C8C] mb-1">by {activity.creator}</p>
                        <div className="flex items-center justify-between text-[12px] text-[#8C8C8C]">
                          <span>{activity.timeAgo}</span>
                          <div className="flex items-center gap-1">
                            <Star size={10} className="text-[#FFA726] fill-current" />
                            {activity.rating}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Collections */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-4">Popular Collections</h3>
              <div className="space-y-4">
                {popularCollections.map((collection) => (
                  <div key={collection.id} className="group cursor-pointer">
                    <div className="p-3 rounded-xl hover:bg-[#F8F9F8] transition-colors duration-200">
                      <div className="flex items-center gap-2 mb-2">
                        {collection.preview.map((emoji, index) => (
                          <span key={index} className="text-sm">{emoji}</span>
                        ))}
                      </div>
                      <h4 className="text-[14px] font-medium text-[#2C2C2C] mb-1 group-hover:text-[#2E7D32] transition-colors">
                        {collection.title}
                      </h4>
                      <p className="text-[12px] text-[#8C8C8C] mb-1">by {collection.creator}</p>
                      <div className="flex items-center justify-between text-[12px] text-[#8C8C8C]">
                        <span>{collection.count} activities</span>
                        <span>{collection.subscribers}k followers</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen9State1DiscoveryDashboard; 