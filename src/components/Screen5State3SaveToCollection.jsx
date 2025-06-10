import React, { useState } from 'react';
import { BookOpen, X, Plus, Lock, Globe, CheckCircle, Folder, Heart, Star, Palette, Calculator } from 'lucide-react';

const Screen5State3SaveToCollection = () => {
  const [selectedCollection, setSelectedCollection] = useState('favorites');
  const [showNewCollection, setShowNewCollection] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');
  const [newCollectionIcon, setNewCollectionIcon] = useState('folder');
  const [isPrivate, setIsPrivate] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const [savedToCollection, setSavedToCollection] = useState('');

  const existingCollections = [
    {
      id: 'favorites',
      name: 'My Favorites',
      count: 12,
      icon: <Heart size={20} className="text-[#D84315]" />,
      isPrivate: true
    },
    {
      id: 'creative',
      name: 'Creative Arts',
      count: 8,
      icon: <Palette size={20} className="text-[#FFA726]" />,
      isPrivate: false
    },
    {
      id: 'math',
      name: 'Math & Numbers',
      count: 5,
      icon: <Calculator size={20} className="text-[#42A5F5]" />,
      isPrivate: true
    },
    {
      id: 'outdoor',
      name: 'Outdoor Adventures',
      count: 3,
      icon: <Star size={20} className="text-[#66BB6A]" />,
      isPrivate: false
    }
  ];

  const iconOptions = [
    { id: 'folder', icon: <Folder size={20} />, color: '#8C8C8C' },
    { id: 'heart', icon: <Heart size={20} />, color: '#D84315' },
    { id: 'star', icon: <Star size={20} />, color: '#FFA726' },
    { id: 'palette', icon: <Palette size={20} />, color: '#42A5F5' },
    { id: 'calculator', icon: <Calculator size={20} />, color: '#66BB6A' },
  ];

  const handleSave = () => {
    const collectionName = selectedCollection === 'new' 
      ? newCollectionName 
      : existingCollections.find(c => c.id === selectedCollection)?.name;
    
    setSavedToCollection(collectionName);
    setShowSuccess(true);
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter'] relative">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium z-30">
        14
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

      {/* Collection Modal */}
      <div className="fixed inset-0 bg-[#1A1A1A] bg-opacity-60 flex items-center justify-center p-4 z-20">
        <div className="bg-[#FFFFFF] rounded-2xl max-w-md w-full shadow-[0_8px_32px_rgba(0,0,0,0.16)] animate-in slide-in-from-bottom-4 duration-300">
          
          {/* Modal Header */}
          <div className="p-6 border-b border-[#E8E8E8] flex items-center justify-between">
            <div>
              <h2 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] tracking-[-0.1px]">
                Save to Collection
              </h2>
              <p className="text-[14px] text-[#8C8C8C] mt-1">Rainbow Paper Sorting</p>
            </div>
            <button className="text-[#8C8C8C] hover:text-[#2C2C2C] transition-colors p-1">
              <X size={20} />
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6">
            {/* Existing Collections */}
            <div className="space-y-3 mb-6">
              {existingCollections.map((collection) => (
                <button
                  key={collection.id}
                  onClick={() => setSelectedCollection(collection.id)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-250 ${
                    selectedCollection === collection.id
                      ? 'border-[#2E7D32] bg-[#E8F5E8] shadow-[0_2px_8px_rgba(46,125,50,0.12)]'
                      : 'border-[#E8E8E8] bg-[#FFFFFF] hover:border-[#A5D6A7]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        selectedCollection === collection.id ? 'border-[#2E7D32] bg-[#2E7D32]' : 'border-[#CCCCCC]'
                      }`}>
                        {selectedCollection === collection.id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                      </div>
                      <div className="flex items-center gap-3">
                        {collection.icon}
                        <div>
                          <p className={`text-[14px] font-medium ${
                            selectedCollection === collection.id ? 'text-[#2E7D32]' : 'text-[#2C2C2C]'
                          }`}>
                            {collection.name}
                          </p>
                          <p className="text-[12px] text-[#8C8C8C]">
                            {collection.count} activities
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {collection.isPrivate ? (
                        <Lock className="text-[#8C8C8C]" size={14} />
                      ) : (
                        <Globe className="text-[#8C8C8C]" size={14} />
                      )}
                    </div>
                  </div>
                </button>
              ))}

              {/* Create New Collection Option */}
              <button
                onClick={() => {
                  setSelectedCollection('new');
                  setShowNewCollection(true);
                }}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-250 border-dashed ${
                  selectedCollection === 'new'
                    ? 'border-[#2E7D32] bg-[#E8F5E8]'
                    : 'border-[#A5D6A7] bg-[#FFFFFF] hover:border-[#2E7D32]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    selectedCollection === 'new' ? 'border-[#2E7D32] bg-[#2E7D32]' : 'border-[#CCCCCC]'
                  }`}>
                    {selectedCollection === 'new' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                  </div>
                  <Plus className="text-[#66BB6A]" size={20} />
                  <span className={`text-[14px] font-medium ${
                    selectedCollection === 'new' ? 'text-[#2E7D32]' : 'text-[#66BB6A]'
                  }`}>
                    Create New Collection
                  </span>
                </div>
              </button>
            </div>

            {/* New Collection Form */}
            {showNewCollection && (
              <div className="bg-[#F8F9F8] rounded-xl p-4 mb-6 animate-in slide-in-from-top-2 duration-300">
                <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-4">New Collection</h3>
                
                {/* Collection Name */}
                <div className="mb-4">
                  <label className="block text-[14px] font-medium text-[#2C2C2C] mb-2">
                    Collection Name
                  </label>
                  <input
                    type="text"
                    value={newCollectionName}
                    onChange={(e) => setNewCollectionName(e.target.value)}
                    className="w-full h-[52px] px-4 py-[14px] rounded-[10px] border-[1.5px] border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none"
                    placeholder="Enter collection name"
                  />
                </div>

                {/* Icon Selection */}
                <div className="mb-4">
                  <label className="block text-[14px] font-medium text-[#2C2C2C] mb-2">
                    Choose Icon
                  </label>
                  <div className="flex gap-2">
                    {iconOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setNewCollectionIcon(option.id)}
                        className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center transition-all duration-200 ${
                          newCollectionIcon === option.id
                            ? 'border-[#2E7D32] bg-[#E8F5E8]'
                            : 'border-[#E8E8E8] bg-[#FFFFFF] hover:border-[#A5D6A7]'
                        }`}
                        style={{ color: newCollectionIcon === option.id ? option.color : '#8C8C8C' }}
                      >
                        {option.icon}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Privacy Toggle */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[14px] font-medium text-[#2C2C2C]">Privacy</p>
                    <p className="text-[12px] text-[#8C8C8C]">
                      {isPrivate ? 'Only visible to you' : 'Visible to community'}
                    </p>
                  </div>
                  <button
                    onClick={() => setIsPrivate(!isPrivate)}
                    className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
                      isPrivate ? 'bg-[#2E7D32]' : 'bg-[#E8E8E8]'
                    }`}
                  >
                    <div
                      className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-all duration-300 ${
                        isPrivate ? 'left-6' : 'left-0.5'
                      }`}
                    />
                  </button>
                </div>
              </div>
            )}

            {/* Save Button */}
            <button
              onClick={handleSave}
              disabled={selectedCollection === 'new' && !newCollectionName.trim()}
              className={`w-full h-12 rounded-xl font-medium text-base tracking-[0.2px] transition-all duration-300 ${
                (selectedCollection !== 'new' || newCollectionName.trim())
                  ? 'bg-[#2E7D32] text-[#FAFAFA] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)]'
                  : 'bg-[#E8E8E8] text-[#8C8C8C] cursor-not-allowed'
              }`}
            >
              Save to Collection
            </button>
          </div>
        </div>
      </div>

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-20 right-4 z-40 animate-in slide-in-from-right-4 duration-300">
          <div className="bg-[#388E3C] text-white px-6 py-4 rounded-xl shadow-[0_8px_24px_rgba(56,142,60,0.24)] flex items-center gap-3">
            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center animate-bounce">
              <CheckCircle className="text-[#388E3C]" size={16} />
            </div>
            <div>
              <p className="text-[14px] font-medium">Activity Saved!</p>
              <p className="text-[12px] opacity-90">Added to "{savedToCollection}"</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Screen5State3SaveToCollection; 