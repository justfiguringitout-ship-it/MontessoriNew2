import React, { useState, useEffect, useCallback } from 'react';
import { BookOpen, Grid, List, Search, Download, Share2, Trash2, MoreVertical, CheckSquare, Square, Loader2, AlertCircle, Tag } from 'lucide-react';
import api from '../lib/api';
import { debounce } from 'lodash';

const Screen8State1PersonalContentLibrary = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [filters, setFilters] = useState({ type: 'all', age: 'all', date: 'all', tag: 'all' });
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [content, setContent] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [allTags, setAllTags] = useState([]);

  const debounceSearch = useCallback(debounce((query) => setDebouncedSearchQuery(query), 300), []);

  useEffect(() => {
    debounceSearch(searchQuery);
  }, [searchQuery, debounceSearch]);

  useEffect(() => {
    const fetchContent = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const params = {
          q: debouncedSearchQuery,
          contentType: filters.type !== 'all' ? filters.type : undefined,
          targetAge: filters.age !== 'all' ? filters.age.split('-')[0] : undefined,
          tag: filters.tag !== 'all' ? filters.tag : undefined,
        };
        const response = await api.get('/content/search', { params });
        setContent(response.data);

        // Extract unique tags from the response
        const uniqueTags = [...new Set(response.data.flatMap(item => item.tags || []))];
        setAllTags(uniqueTags);

      } catch (err) {
        setError('Failed to fetch your content library.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchContent();
  }, [debouncedSearchQuery, filters]);

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const handleItemSelect = (itemId) => {
    setSelectedItems(prev => prev.includes(itemId) ? prev.filter(id => id !== itemId) : [...prev, itemId]);
  };

  const handleSelectAll = () => {
    if (selectedItems.length === content.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(content.map(item => item.id));
    }
  };
  
  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const renderContent = () => {
    if (isLoading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin text-green-600" size={32} /></div>;
    if (error) return <div className="text-red-500 p-8 text-center"><AlertCircle className="inline-block mr-2" />{error}</div>;
    if (content.length === 0) return <div className="p-8 text-center text-gray-500">No content found. Try adjusting your search or filters.</div>;

    if (viewMode === 'grid') {
      return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {content.map((item) => (
            <div key={item.id} className="bg-white rounded-lg p-4 shadow-sm border group transition-all hover:shadow-md">
              <div className="w-full h-32 bg-gray-100 rounded-md flex items-center justify-center mb-4">
                <span className="text-3xl">📄</span>
              </div>
              <h3 className="font-semibold text-sm truncate mb-1">{item.parameters.title || 'Generated Content'}</h3>
              <p className="text-xs text-gray-500 mb-2 capitalize">{item.contentType.replace('_', ' ')}</p>
              <div className="flex flex-wrap gap-1 mb-2">
                {(item.tags || []).map(tag => (
                  <span key={tag} className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
              <p className="text-xs text-gray-400">Created: {formatDate(item.createdAt)}</p>
            </div>
          ))}
        </div>
      );
    } else {
      return (
        <div className="bg-white rounded-lg shadow-sm border">
          {content.map((item) => (
            <div key={item.id} className="p-4 border-b flex items-center gap-4 group">
              <div className="w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center text-2xl">📄</div>
              <div className="flex-grow">
                <h3 className="font-semibold text-sm">{item.parameters.title || 'Generated Content'}</h3>
                <p className="text-xs text-gray-500 capitalize">{item.contentType.replace('_', ' ')}</p>
              </div>
              <div className="flex-shrink-0 flex flex-wrap gap-1 max-w-xs">
                {(item.tags || []).map(tag => (
                  <span key={tag} className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
              <p className="text-xs text-gray-400 w-24 text-right">{formatDate(item.createdAt)}</p>
            </div>
          ))}
        </div>
      );
    }
  };

  const [showBulkActions, setShowBulkActions] = useState(false);

  const handleSelectAllBulk = () => {
    if (selectedItems.length === content.length) {
      setSelectedItems([]);
      setShowBulkActions(false);
    } else {
      setSelectedItems(content.map(item => item.id));
      setShowBulkActions(true);
    }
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
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                  className="h-10 px-3 rounded-[10px] border border-[#E8E8E8] focus:border-[#2E7D32] bg-[#FFFFFF] text-[#2C2C2C] outline-none"
                >
                  <option value="all">All Types</option>
                  <option value="word">Word Worksheets</option>
                  <option value="math">Math Worksheets</option>
                  <option value="coloring">Coloring Pages</option>
                </select>

                <select
                  value={filters.age}
                  onChange={(e) => handleFilterChange('age', e.target.value)}
                  className="h-10 px-3 rounded-[10px] border border-[#E8E8E8] focus:border-[#2E7D32] bg-[#FFFFFF] text-[#2C2C2C] outline-none"
                >
                  <option value="all">All Ages</option>
                  <option value="3-5 years">3-5 years</option>
                  <option value="4-6 years">4-6 years</option>
                  <option value="5-7 years">5-7 years</option>
                </select>

                <select
                  value={filters.date}
                  onChange={(e) => handleFilterChange('date', e.target.value)}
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
              Showing {content.length} of {content.length} items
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
        
        {/* Tag Filters */}
        <div className="max-w-7xl mx-auto px-8 mb-8">
            <div className="flex flex-wrap gap-2">
                <button onClick={() => handleFilterChange('tag', 'all')} className={`px-3 py-1 text-sm rounded-full transition-colors ${filters.tag === 'all' ? 'bg-green-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}>All Tags</button>
                {allTags.map(tag => (
                    <button key={tag} onClick={() => handleFilterChange('tag', tag)} className={`px-3 py-1 text-sm rounded-full transition-colors capitalize ${filters.tag === tag ? 'bg-green-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}>{tag}</button>
                ))}
            </div>
        </div>

        {renderContent()}
      </div>
    </div>
  );
};

export default Screen8State1PersonalContentLibrary; 