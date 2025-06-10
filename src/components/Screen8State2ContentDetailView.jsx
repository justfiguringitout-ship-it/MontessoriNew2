import React, { useState } from 'react';
import { BookOpen, ArrowLeft, Download, Share2, Edit3, Trash2, ZoomIn, ZoomOut, Heart, Star, Link, Mail, X, ChevronLeft, ChevronRight } from 'lucide-react';

const Screen8State2ContentDetailView = () => {
  const [zoomLevel, setZoomLevel] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const content = {
    id: 1,
    title: 'ook Word Family',
    type: 'Word Worksheet',
    description: 'A comprehensive worksheet for practicing ook word family with tracing and writing practice.',
    ageRange: '4-6 years',
    createdAt: '2024-01-15T10:30:00Z',
    modifiedAt: '2024-01-15T14:20:00Z',
    fileSize: '1.2 MB',
    pageCount: 1,
    downloads: 12,
    views: 45,
    rating: 4.7,
    tags: ['word family', 'phonics', 'reading', 'writing'],
    parameters: {
      wordFamily: 'ook',
      wordCount: 6,
      font: 'print'
    },
    usage: {
      totalDownloads: 89,
      thisWeek: 12,
      topCountries: ['United States', 'Canada', 'Australia']
    }
  };

  const relatedContent = [
    {
      id: 2,
      title: '-an Word Family Practice',
      type: 'Word Worksheet',
      thumbnail: '📝',
      rating: 4.5,
      downloads: 34
    },
    {
      id: 3,
      title: '-ig Family Worksheet',
      type: 'Word Worksheet',
      thumbnail: '📝',
      rating: 4.3,
      downloads: 28
    },
    {
      id: 4,
      title: 'Phonics Sound Practice',
      type: 'Word Worksheet',
      thumbnail: '🔤',
      rating: 4.8,
      downloads: 52
    }
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleZoom = (direction) => {
    if (direction === 'in') {
      setZoomLevel(Math.min(200, zoomLevel + 25));
    } else {
      setZoomLevel(Math.max(50, zoomLevel - 25));
    }
  };

  const shareOptions = [
    { id: 'link', label: 'Copy Link', icon: <Link size={16} />, description: 'Share a link to this content' },
    { id: 'email', label: 'Email', icon: <Mail size={16} />, description: 'Send via email' },
    { id: 'download', label: 'Download & Share', icon: <Download size={16} />, description: 'Download file to share' }
  ];

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium z-30">
        21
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
      <div className="max-w-7xl mx-auto px-8 pt-8 pb-20">
        {/* Back Navigation */}
        <button className="flex items-center gap-2 text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-[14px] font-medium mb-6">
          <ArrowLeft size={16} />
          Back to Library
        </button>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Preview Panel */}
          <div className="lg:col-span-3">
            {/* Preview Header */}
            <div className="bg-[#FFFFFF] rounded-t-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] border-b-0">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-[24px] font-bold text-[#2C2C2C] mb-1">{content.title}</h1>
                  <p className="text-[14px] text-[#8C8C8C]">{content.type} • {content.ageRange}</p>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsLiked(!isLiked)}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
                      isLiked ? 'bg-[#FFE8E8] text-[#D84315]' : 'bg-[#F8F9F8] text-[#8C8C8C] hover:text-[#D84315]'
                    }`}
                  >
                    <Heart size={16} className={isLiked ? 'fill-current' : ''} />
                  </button>
                  <button
                    onClick={() => setShowShareModal(true)}
                    className="w-10 h-10 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#E8F5E8] hover:text-[#2E7D32] transition-colors"
                  >
                    <Share2 size={16} />
                  </button>
                  <button className="w-10 h-10 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#E8F5E8] hover:text-[#2E7D32] transition-colors">
                    <Edit3 size={16} />
                  </button>
                  <button
                    onClick={() => setShowDeleteModal(true)}
                    className="w-10 h-10 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#FFE8E8] hover:text-[#D32F2F] transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Preview Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-[12px] text-[#8C8C8C]">
                    <span>Page {currentPage} of {content.pageCount}</span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="w-6 h-6 bg-[#F8F9F8] rounded flex items-center justify-center hover:bg-[#E8F5E8] disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronLeft size={12} />
                      </button>
                      <button
                        onClick={() => setCurrentPage(Math.min(content.pageCount, currentPage + 1))}
                        disabled={currentPage === content.pageCount}
                        className="w-6 h-6 bg-[#F8F9F8] rounded flex items-center justify-center hover:bg-[#E8F5E8] disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronRight size={12} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleZoom('out')}
                    className="w-8 h-8 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#E8F5E8] transition-colors"
                  >
                    <ZoomOut size={14} />
                  </button>
                  <span className="text-[12px] text-[#8C8C8C] min-w-[3rem] text-center">{zoomLevel}%</span>
                  <button
                    onClick={() => handleZoom('in')}
                    className="w-8 h-8 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#E8F5E8] transition-colors"
                  >
                    <ZoomIn size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Preview Area */}
            <div className="bg-[#FFFFFF] rounded-b-2xl p-8 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] border-t-0">
              <div 
                className="border border-[#E8E8E8] rounded-lg p-8 bg-[#FAFAFA] min-h-[700px] overflow-auto transition-transform duration-300"
                style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top left' }}
              >
                {/* Worksheet Content */}
                <div className="text-center mb-8">
                  <div className="mb-4">
                    <div className="text-[14px] text-[#8C8C8C] mb-1">Name: ________________</div>
                  </div>
                  <h2 className="text-[24px] font-bold text-[#2C2C2C] mb-2">
                    {content.title}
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

                <div className="mt-8 pt-4 border-t border-[#E8E8E8] text-center">
                  <p className="text-[12px] text-[#8C8C8C]">
                    Generated with Montessori Activities • {formatDate(content.createdAt)}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex gap-4">
                <button className="bg-[#2E7D32] text-[#FAFAFA] h-12 px-6 rounded-xl font-medium text-base tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300 flex items-center gap-2">
                  <Download size={16} />
                  Download PDF ({content.fileSize})
                </button>
                <button className="border-2 border-[#2E7D32] text-[#2E7D32] bg-transparent h-12 px-6 rounded-xl font-medium text-base tracking-[0.2px] hover:bg-[#E8F5E8] transition-all duration-300 flex items-center gap-2">
                  <Edit3 size={16} />
                  Edit Parameters
                </button>
              </div>
            </div>
          </div>

          {/* Metadata Sidebar */}
          <div className="space-y-6">
            {/* File Information */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-4">File Information</h3>
              <div className="space-y-3 text-[14px]">
                <div className="flex justify-between">
                  <span className="text-[#8C8C8C]">Created</span>
                  <span className="text-[#2C2C2C]">{formatDate(content.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C8C8C]">Modified</span>
                  <span className="text-[#2C2C2C]">{formatDate(content.modifiedAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C8C8C]">File Size</span>
                  <span className="text-[#2C2C2C]">{content.fileSize}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C8C8C]">Pages</span>
                  <span className="text-[#2C2C2C]">{content.pageCount}</span>
                </div>
              </div>
            </div>

            {/* Generation Parameters */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-4">Generation Settings</h3>
              <div className="space-y-3 text-[14px]">
                <div className="flex justify-between">
                  <span className="text-[#8C8C8C]">Word Family</span>
                  <span className="text-[#2C2C2C]">{content.parameters.wordFamily}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C8C8C]">Word Count</span>
                  <span className="text-[#2C2C2C]">{content.parameters.wordCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C8C8C]">Font Style</span>
                  <span className="text-[#2C2C2C] capitalize">{content.parameters.font}</span>
                </div>
              </div>
            </div>

            {/* Usage Statistics */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-4">Usage Statistics</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-[20px] font-bold text-[#2E7D32]">{content.downloads}</div>
                    <div className="text-[12px] text-[#8C8C8C]">Downloads</div>
                  </div>
                  <div>
                    <div className="text-[20px] font-bold text-[#2E7D32]">{content.views}</div>
                    <div className="text-[12px] text-[#8C8C8C]">Views</div>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={16}
                        className={`${
                          star <= content.rating
                            ? 'text-[#FFA726] fill-current'
                            : 'text-[#E8E8E8]'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="text-[14px] font-medium text-[#2C2C2C]">{content.rating}/5.0</div>
                  <div className="text-[12px] text-[#8C8C8C]">Average Rating</div>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {content.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-[#E8F5E8] text-[#2E7D32] rounded-full text-[12px] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Related Content */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[16px] font-medium text-[#2C2C2C] mb-4">Related Content</h3>
              <div className="space-y-3">
                {relatedContent.map((item) => (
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
                          <div className="flex items-center gap-1">
                            <Star size={10} className="text-[#FFA726] fill-current" />
                            {item.rating}
                          </div>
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
            </div>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-[#FFFFFF] rounded-2xl p-6 max-w-md w-full mx-4 shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-medium text-[#2C2C2C]">Share Content</h3>
              <button
                onClick={() => setShowShareModal(false)}
                className="w-8 h-8 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#E8E8E8] transition-colors"
              >
                <X size={16} />
              </button>
            </div>
            
            <div className="space-y-3">
              {shareOptions.map((option) => (
                <button
                  key={option.id}
                  className="w-full p-4 text-left rounded-xl border border-[#E8E8E8] hover:border-[#2E7D32] hover:bg-[#F8F9F8] transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#E8F5E8] rounded-lg flex items-center justify-center group-hover:bg-[#2E7D32] group-hover:text-white transition-colors">
                      {option.icon}
                    </div>
                    <div>
                      <div className="text-[14px] font-medium text-[#2C2C2C]">{option.label}</div>
                      <div className="text-[12px] text-[#8C8C8C]">{option.description}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-[#FFFFFF] rounded-2xl p-6 max-w-md w-full mx-4 shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFE8E8] rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="text-[#D32F2F]" size={24} />
              </div>
              <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-2">Delete Content</h3>
              <p className="text-[14px] text-[#5C5C5C] mb-6">
                Are you sure you want to delete "{content.title}"? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 border-2 border-[#E8E8E8] text-[#5C5C5C] bg-transparent h-12 rounded-xl font-medium text-base hover:bg-[#F8F9F8] transition-all duration-300"
                >
                  Cancel
                </button>
                <button className="flex-1 bg-[#D32F2F] text-white h-12 rounded-xl font-medium text-base hover:bg-[#B71C1C] transition-all duration-300">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Screen8State2ContentDetailView; 