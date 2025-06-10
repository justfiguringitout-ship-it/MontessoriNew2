import React, { useState } from 'react';
import { BookOpen, Plus, Search, Lock, Users, Eye, Star, MoreVertical } from 'lucide-react';

const Screen10State1CollectionsOverview = () => {
  const [activeTab, setActiveTab] = useState('my-collections');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [sortBy, setSortBy] = useState('updated');

  const myCollections = [
    {
      id: 1,
      title: 'STEM Adventures',
      description: 'Science experiments and engineering challenges for curious minds',
      itemCount: 24,
      isPrivate: false,
      lastUpdated: '2 days ago',
      preview: ['🧪', '🔬', '🌋'],
      subscribers: 45,
      views: 234
    },
    {
      id: 2,
      title: 'Rainy Day Activities',
      description: 'Indoor activities to keep kids engaged when stuck inside',
      itemCount: 18,
      isPrivate: true,
      lastUpdated: '1 week ago',
      preview: ['🎨', '📚', '🧩'],
      subscribers: 0,
      views: 67
    },
    {
      id: 3,
      title: 'Fine Motor Skills',
      description: 'Activities to develop hand strength and coordination',
      itemCount: 32,
      isPrivate: false,
      lastUpdated: '3 days ago',
      preview: ['✂️', '🧵', '🔘'],
      subscribers: 28,
      views: 189
    },
    {
      id: 4,
      title: 'Math Made Fun',
      description: 'Hands-on math activities for early learners',
      itemCount: 15,
      isPrivate: false,
      lastUpdated: '5 days ago',
      preview: ['🔢', '📊', '🧮'],
      subscribers: 32,
      views: 156
    }
  ];

  const publicCollections = [
    {
      id: 5,
      title: 'Montessori Kitchen Lab',
      creator: 'KitchenScience',
      description: 'Transform your kitchen into a learning laboratory',
      itemCount: 28,
      followers: 234,
      isFollowing: true,
      preview: ['🥄', '⚗️', '🧪'],
      rating: 4.8
    },
    {
      id: 6,
      title: 'Nature Exploration',
      creator: 'OutdoorMama',
      description: 'Outdoor activities to connect children with nature',
      itemCount: 45,
      followers: 189,
      isFollowing: false,
      preview: ['🌿', '🐛', '🌸'],
      rating: 4.9
    },
    {
      id: 7,
      title: 'Art & Creativity Corner',
      creator: 'CreativeKids',
      description: 'Inspiring art projects using everyday materials',
      itemCount: 38,
      followers: 156,
      isFollowing: true,
      preview: ['🎨', '✂️', '🖍️'],
      rating: 4.7
    }
  ];

  const filteredMyCollections = myCollections.filter(collection =>
    collection.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    collection.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPublicCollections = publicCollections.filter(collection =>
    collection.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    collection.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium z-30">
        25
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
              <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium">
                My Collection
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Generators
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Community
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Account
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Page Header */}
      <div className="bg-[#FFFFFF] border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] mb-2 tracking-[-0.3px]">
                My Collections
              </h1>
              <p className="text-[18px] leading-[26px] text-[#5C5C5C]">
                Organize and discover curated activity collections
              </p>
            </div>
            
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-[#2E7D32] text-[#FAFAFA] h-12 px-6 rounded-xl font-medium text-base tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300 flex items-center gap-2"
            >
              <Plus size={16} />
              Create Collection
            </button>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-8 mb-6">
            <button
              onClick={() => setActiveTab('my-collections')}
              className={`text-base font-medium pb-2 border-b-2 transition-colors ${
                activeTab === 'my-collections'
                  ? 'text-[#2E7D32] border-[#2E7D32]'
                  : 'text-[#8C8C8C] border-transparent hover:text-[#5C5C5C]'
              }`}
            >
              My Collections ({myCollections.length})
            </button>
            <button
              onClick={() => setActiveTab('public-collections')}
              className={`text-base font-medium pb-2 border-b-2 transition-colors ${
                activeTab === 'public-collections'
                  ? 'text-[#2E7D32] border-[#2E7D32]'
                  : 'text-[#8C8C8C] border-transparent hover:text-[#5C5C5C]'
              }`}
            >
              Following ({publicCollections.filter(c => c.isFollowing).length})
            </button>
          </div>

          {/* Search and Filter */}
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8C8C8C]" size={16} />
              <input
                type="text"
                placeholder="Search collections..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 pl-10 pr-4 rounded-lg border border-[#E8E8E8] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-10 px-3 rounded-lg border border-[#E8E8E8] focus:border-[#2E7D32] bg-[#FFFFFF] text-[#2C2C2C] outline-none"
            >
              <option value="updated">Recently Updated</option>
              <option value="alphabetical">Alphabetical</option>
              <option value="items">Item Count</option>
              <option value="subscribers">Most Popular</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {activeTab === 'my-collections' ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMyCollections.map((collection) => (
              <div
                key={collection.id}
                className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] hover:scale-[1.02] transition-all duration-300 group cursor-pointer"
              >
                {/* Privacy Status */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    {collection.isPrivate ? (
                      <Lock className="text-[#8C8C8C]" size={16} />
                    ) : (
                      <Users className="text-[#66BB6A]" size={16} />
                    )}
                    <span className="text-[12px] text-[#8C8C8C]">
                      {collection.isPrivate ? 'Private' : 'Public'}
                    </span>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <MoreVertical className="text-[#8C8C8C]" size={16} />
                  </button>
                </div>

                {/* Preview Icons */}
                <div className="flex items-center gap-2 mb-4">
                  {collection.preview.map((emoji, index) => (
                    <div key={index} className="w-12 h-12 bg-[#E8F5E8] rounded-xl flex items-center justify-center text-xl">
                      {emoji}
                    </div>
                  ))}
                </div>

                {/* Collection Info */}
                <div className="mb-4">
                  <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-2 group-hover:text-[#2E7D32] transition-colors">
                    {collection.title}
                  </h3>
                  <p className="text-[14px] text-[#8C8C8C] line-clamp-2 mb-3">
                    {collection.description}
                  </p>
                  
                  <div className="flex items-center gap-4 text-[12px] text-[#8C8C8C]">
                    <span>{collection.itemCount} activities</span>
                    <span>•</span>
                    <span>Updated {collection.lastUpdated}</span>
                  </div>
                </div>

                {/* Stats */}
                {!collection.isPrivate && (
                  <div className="flex items-center justify-between pt-4 border-t border-[#F0F0F0]">
                    <div className="flex items-center gap-4 text-[12px] text-[#8C8C8C]">
                      <div className="flex items-center gap-1">
                        <Users size={12} />
                        {collection.subscribers} followers
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye size={12} />
                        {collection.views} views
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Create Collection Card */}
            <div
              onClick={() => setShowCreateModal(true)}
              className="bg-[#F8F9F8] border-2 border-dashed border-[#CCCCCC] rounded-2xl p-6 hover:border-[#2E7D32] hover:bg-[#E8F5E8] transition-all duration-300 cursor-pointer group flex flex-col items-center justify-center text-center min-h-[200px]"
            >
              <Plus className="text-[#8C8C8C] group-hover:text-[#2E7D32] mb-3" size={32} />
              <h3 className="text-[16px] font-medium text-[#8C8C8C] group-hover:text-[#2E7D32] mb-2">
                Create New Collection
              </h3>
              <p className="text-[14px] text-[#8C8C8C]">
                Organize your favorite activities
              </p>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPublicCollections.filter(c => c.isFollowing).map((collection) => (
              <div
                key={collection.id}
                className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] hover:scale-[1.02] transition-all duration-300 group cursor-pointer"
              >
                {/* Creator Info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-[#E8F5E8] rounded-full flex items-center justify-center">
                      <Users className="text-[#2E7D32]" size={12} />
                    </div>
                    <span className="text-[12px] text-[#8C8C8C]">by {collection.creator}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="text-[#FFA726] fill-current" size={12} />
                    <span className="text-[12px] text-[#8C8C8C]">{collection.rating}</span>
                  </div>
                </div>

                {/* Preview Icons */}
                <div className="flex items-center gap-2 mb-4">
                  {collection.preview.map((emoji, index) => (
                    <div key={index} className="w-12 h-12 bg-[#E8F5E8] rounded-xl flex items-center justify-center text-xl">
                      {emoji}
                    </div>
                  ))}
                </div>

                {/* Collection Info */}
                <div className="mb-4">
                  <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-2 group-hover:text-[#2E7D32] transition-colors">
                    {collection.title}
                  </h3>
                  <p className="text-[14px] text-[#8C8C8C] line-clamp-2 mb-3">
                    {collection.description}
                  </p>
                  
                  <div className="flex items-center gap-4 text-[12px] text-[#8C8C8C]">
                    <span>{collection.itemCount} activities</span>
                    <span>•</span>
                    <span>{collection.followers} followers</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-[#F0F0F0]">
                  <button className="text-[12px] text-[#66BB6A] hover:text-[#2E7D32] transition-colors font-medium">
                    Following
                  </button>
                  <button className="text-[12px] text-[#8C8C8C] hover:text-[#2E7D32] transition-colors">
                    View Collection
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Collection Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-[#FFFFFF] rounded-2xl p-6 max-w-md w-full mx-4 shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[18px] font-medium text-[#2C2C2C]">Create New Collection</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="w-8 h-8 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#E8E8E8] transition-colors"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[14px] font-medium text-[#2C2C2C] mb-2">
                  Collection Name
                </label>
                <input
                  type="text"
                  placeholder="Enter collection name..."
                  className="w-full h-12 px-4 rounded-lg border border-[#E8E8E8] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none"
                />
              </div>

              <div>
                <label className="block text-[14px] font-medium text-[#2C2C2C] mb-2">
                  Description
                </label>
                <textarea
                  placeholder="Describe your collection..."
                  className="w-full h-24 px-4 py-3 rounded-lg border border-[#E8E8E8] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none resize-none"
                />
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-[#2E7D32] rounded border-[#CCCCCC] focus:ring-[#2E7D32]"
                  />
                  <span className="text-[14px] text-[#2C2C2C]">Make this collection public</span>
                </label>
                <p className="text-[12px] text-[#8C8C8C] mt-1 ml-7">
                  Other users can discover and follow your collection
                </p>
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 border-2 border-[#E8E8E8] text-[#5C5C5C] bg-transparent h-12 rounded-xl font-medium text-base hover:bg-[#F8F9F8] transition-all duration-300"
              >
                Cancel
              </button>
              <button className="flex-1 bg-[#2E7D32] text-white h-12 rounded-xl font-medium text-base hover:bg-[#1B5E20] transition-all duration-300">
                Create Collection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Screen10State1CollectionsOverview; 