import React, { useState, useEffect, useCallback } from 'react';
import { BookOpen, Grid, List, Search, Loader2, AlertCircle } from 'lucide-react';
import api from '../lib/api';
import { debounce } from 'lodash';

// This component is heavily based on Screen8State1PersonalContentLibrary
const DiscoverPage = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [filters, setFilters] = useState({ type: 'all', age: 'all', tag: 'all' });
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [content, setContent] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [allTags, setAllTags] = useState([]);

  const debounceSearch = useCallback(debounce((query) => setDebouncedSearchQuery(query), 300), []);

  useEffect(() => {
    debounceSearch(searchQuery);
  }, [searchQuery, debounceSearch]);

  useEffect(() => {
    const fetchPublicContent = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const params = {
          scope: 'public', // The key change to fetch public content
          q: debouncedSearchQuery,
          contentType: filters.type !== 'all' ? filters.type : undefined,
          targetAge: filters.age !== 'all' ? filters.age.split('-')[0] : undefined,
          tag: filters.tag !== 'all' ? filters.tag : undefined,
        };
        const response = await api.get('/content/search', { params });
        setContent(response.data);
        const uniqueTags = [...new Set(response.data.flatMap(item => item.tags || []))];
        setAllTags(uniqueTags);
      } catch (err) {
        setError('Failed to fetch public content.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchPublicContent();
  }, [debouncedSearchQuery, filters]);

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };
  
  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const renderContent = () => {
    if (isLoading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin text-green-600" size={32} /></div>;
    if (error) return <div className="text-red-500 p-8 text-center"><AlertCircle className="inline-block mr-2" />{error}</div>;
    if (content.length === 0) return <div className="p-8 text-center text-gray-500">No public content found. Try a different search.</div>;
    // Rendering logic for grid/list will be similar to PersonalContentLibrary
    return <div>...</div>
  };

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter']">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <h1 className="text-3xl font-bold mb-2">Discover Public Content</h1>
        <p className="text-gray-600 mb-6">Explore activities and worksheets created by the community.</p>
        
        {/* Filters and Search Bar */}
        {/* ... UI for filters will be here, calling handleFilterChange and setSearchQuery ... */}

        {renderContent()}
      </div>
    </div>
  );
};

export default DiscoverPage; 