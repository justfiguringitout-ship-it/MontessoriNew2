import React, { useState } from 'react';
import { BookOpen, Grid, List, Search, Download, Share2, Trash2, Eye, MoreVertical, CheckSquare, Square } from 'lucide-react';

const Screen8State1PersonalContentLibrary = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedAge, setSelectedAge] = useState('all');
  const [selectedDate, setSelectedDate] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [showBulkActions, setShowBulkActions] = useState(false);

  const content = [
    {
      id: 1,
      title: '-at Word Family Practice',
      type: 'Word Worksheet',
      ageRange: '4-6 years',
      createdAt: '2024-01-15',
      fileSize: '1.2 MB',
      downloads: 12,
      thumbnail: '📝',
      status: 'recent'
    },
    {
      id: 2,
      title: 'Addition to 10',
      type: 'Math Worksheet',
      ageRange: '5-7 years',
      createdAt: '2024-01-12',
      fileSize: '0.8 MB',
      downloads: 8,
      thumbnail: '🔢',
      status: 'popular'
    },
    {
      id: 3,
      title: 'Ocean Animals Coloring',
      type: 'Coloring Page',
      ageRange: '3-5 years',
      createdAt: '2024-01-10',
      fileSize: '2.1 MB',
      downloads: 24,
      thumbnail: '🎨',
      status: 'popular'
    },
    {
      id: 4,
      title: 'Letter Recognition A-F',
      type: 'Word Worksheet',
      ageRange: '3-5 years',
      createdAt: '2024-01-08',
      fileSize: '1.5 MB',
      downloads: 15,
      thumbnail: '✏️',
      status: 'recent'
    },
    {
      id: 5,
      title: 'Counting Practice 1-20',
      type: 'Math Worksheet',
      ageRange: '4-6 years',
      createdAt: '2024-01-05',
      fileSize: '1.0 MB',
      downloads: 6,
      thumbnail: '🔢',
      status: 'normal'
    },
    {
      id: 6,
      title: 'Pattern Recognition Shapes',
      type: 'Math Worksheet',
      ageRange: '5-7 years',
      createdAt: '2024-01-03',
      fileSize: '0.9 MB',
      downloads: 11,
      thumbnail: '🔺',
      status: 'normal'
    }
  ];

  const filteredContent = content.filter(item => {
    const matchesType = selectedFilter === 'all' || item.type.toLowerCase().includes(selectedFilter.toLowerCase());
    const matchesAge = selectedAge === 'all' || item.ageRange === selectedAge;
    const matchesSearch = searchQuery === '' || item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesAge && matchesSearch;
  });

  const handleItemSelect = (itemId) => {
    setSelectedItems(prev => {
      const newSelected = prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId];
      setShowBulkActions(newSelected.length > 0);
      return newSelected;
    });
  };

  const handleSelectAll = () => {
    if (selectedItems.length === filteredContent.length) {
      setSelectedItems([]);
      setShowBulkActions(false);
    } else {
      setSelectedItems(filteredContent.map(item => item.id));
      setShowBulkActions(true);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const totalStorage = '45.2 MB';
  const storageLimit = '1 GB';
  const storagePercent = 4.5;

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        20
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
                Account
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 pt-12 pb-20">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] mb-2 tracking-[-0.3px]">
              My Generated Content
            </h1>
            <div className="flex items-center gap-6 text-[14px] text-[#5C5C5C]">
              <span>{content.length} items created</span>
              <span>Storage: {totalStorage} / {storageLimit}</span>
              <div className="flex items-center gap-2">
                <div className="w-16 h-1.5 bg-[#E8E8E8] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#2E7D32] rounded-full transition-all duration-300"
                    style={{ width: `${storagePercent}%` }}
                  ></div>
                </div>
                <span>{storagePercent}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8C8C8C]" size={16} />
                <input
                  type="text"
                  placeholder="Search content..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-80 h-10 pl-10 pr-4 rounded-[10px] border border-[#E8E8E8] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none"
                />
              </div>

              {/* Filters */}
              <div className="flex items-center gap-3">
                <select
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="h-10 px-3 rounded-[10px] border border-[#E8E8E8] focus:border-[#2E7D32] bg-[#FFFFFF] text-[#2C2C2C] outline-none"
                >
                  <option value="all">All Types</option>
                  <option value="word">Word Worksheets</option>
                  <option value="math">Math Worksheets</option>
                  <option value="coloring">Coloring Pages</option>
                </select>

                <select
                  value={selectedAge}
                  onChange={(e) => setSelectedAge(e.target.value)}
                  className="h-10 px-3 rounded-[10px] border border-[#E8E8E8] focus:border-[#2E7D32] bg-[#FFFFFF] text-[#2C2C2C] outline-none"
                >
                  <option value="all">All Ages</option>
                  <option value="3-5 years">3-5 years</option>
                  <option value="4-6 years">4-6 years</option>
                  <option value="5-7 years">5-7 years</option>
                </select>

                <select
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="h-10 px-3 rounded-[10px] border border-[#E8E8E8] focus:border-[#2E7D32] bg-[#FFFFFF] text-[#2C2C2C] outline-none"
                >
                  <option value="all">All Dates</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                </select>
              </div>
            </div>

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
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between">
            <p className="text-[14px] text-[#5C5C5C]">
              Showing {filteredContent.length} of {content.length} items
            </p>
            
            {/* Bulk Actions */}
            {showBulkActions && (
              <div className="flex items-center gap-3">
                <span className="text-[14px] text-[#5C5C5C]">
                  {selectedItems.length} selected
                </span>
                <button className="flex items-center gap-2 px-3 py-1.5 bg-[#E8F5E8] text-[#2E7D32] rounded-lg hover:bg-[#A5D6A7] transition-colors text-[12px] font-medium">
                  <Download size={12} />
                  Download All
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 bg-[#FFE8E8] text-[#D32F2F] rounded-lg hover:bg-[#FFCDD2] transition-colors text-[12px] font-medium">
                  <Trash2 size={12} />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Content Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredContent.map((item) => (
              <div
                key={item.id}
                className="bg-[#FFFFFF] rounded-2xl p-4 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] hover:scale-[1.02] transition-all duration-300 group"
              >
                {/* Selection Checkbox */}
                <div className="flex items-center justify-between mb-3">
                  <button
                    onClick={() => handleItemSelect(item.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    {selectedItems.includes(item.id) ? (
                      <CheckSquare className="text-[#2E7D32]" size={18} />
                    ) : (
                      <Square className="text-[#8C8C8C]" size={18} />
                    )}
                  </button>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <MoreVertical className="text-[#8C8C8C]" size={16} />
                  </button>
                </div>

                {/* Thumbnail */}
                <div className="w-full h-32 bg-[#F8F9F8] rounded-xl flex items-center justify-center mb-4 relative overflow-hidden">
                  <span className="text-[32px]">{item.thumbnail}</span>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
                    <Eye className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={24} />
                  </div>
                </div>

                {/* Content Info */}
                <div className="space-y-2">
                  <h3 className="text-[14px] font-medium text-[#2C2C2C] line-clamp-2">{item.title}</h3>
                  <p className="text-[12px] text-[#8C8C8C]">{item.type} • {item.ageRange}</p>
                  
                  <div className="flex items-center justify-between text-[12px] text-[#8C8C8C]">
                    <span>{formatDate(item.createdAt)}</span>
                    <span>{item.fileSize}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[12px] text-[#8C8C8C]">
                      <Download size={10} />
                      {item.downloads}
                    </div>
                    <div className="flex gap-1">
                      <button className="w-6 h-6 bg-[#F8F9F8] rounded-md flex items-center justify-center hover:bg-[#E8F5E8] hover:text-[#2E7D32] transition-colors">
                        <Download size={12} />
                      </button>
                      <button className="w-6 h-6 bg-[#F8F9F8] rounded-md flex items-center justify-center hover:bg-[#E8F5E8] hover:text-[#2E7D32] transition-colors">
                        <Share2 size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#FFFFFF] rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] overflow-hidden">
            {/* List Header */}
            <div className="border-b border-[#E8E8E8] px-6 py-4 bg-[#F8F9F8]">
              <div className="flex items-center gap-4">
                <button
                  onClick={handleSelectAll}
                  className="flex items-center gap-2 text-[12px] font-medium text-[#2E7D32]"
                >
                  {selectedItems.length === filteredContent.length ? (
                    <CheckSquare size={16} />
                  ) : (
                    <Square size={16} />
                  )}
                  Select All
                </button>
                <span className="text-[12px] text-[#8C8C8C]">Title</span>
              </div>
            </div>

            {/* List Items */}
            <div className="divide-y divide-[#F0F0F0]">
              {filteredContent.map((item) => (
                <div
                  key={item.id}
                  className="px-6 py-4 hover:bg-[#F8F9F8] transition-colors duration-200 group"
                >
                  <div className="flex items-center gap-4">
                    {/* Selection */}
                    <button
                      onClick={() => handleItemSelect(item.id)}
                      className="opacity-50 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      {selectedItems.includes(item.id) ? (
                        <CheckSquare className="text-[#2E7D32]" size={16} />
                      ) : (
                        <Square className="text-[#8C8C8C]" size={16} />
                      )}
                    </button>

                    {/* Thumbnail */}
                    <div className="w-12 h-12 bg-[#F8F9F8] rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-[16px]">{item.thumbnail}</span>
                    </div>

                    {/* Content Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[14px] font-medium text-[#2C2C2C] truncate">{item.title}</h3>
                      <p className="text-[12px] text-[#8C8C8C]">{item.type} • {item.ageRange}</p>
                    </div>

                    {/* Metadata */}
                    <div className="flex items-center gap-8 text-[12px] text-[#8C8C8C]">
                      <span className="w-20 text-right">{formatDate(item.createdAt)}</span>
                      <span className="w-16 text-right">{item.fileSize}</span>
                      <div className="flex items-center gap-1 w-12 justify-end">
                        <Download size={10} />
                        {item.downloads}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button className="w-8 h-8 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#E8F5E8] hover:text-[#2E7D32] transition-colors">
                        <Download size={14} />
                      </button>
                      <button className="w-8 h-8 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#E8F5E8] hover:text-[#2E7D32] transition-colors">
                        <Share2 size={14} />
                      </button>
                      <button className="w-8 h-8 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#FFE8E8] hover:text-[#D32F2F] transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Screen8State1PersonalContentLibrary; 