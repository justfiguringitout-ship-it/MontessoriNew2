import React, { useState } from 'react';
import { Settings, Users, FileText, BarChart3, Shield, Flag, CheckCircle, XCircle, Eye, AlertTriangle, Clock, User, Search, Filter, MoreVertical, ChevronDown } from 'lucide-react';

const Screen13State1ModerationQueue = () => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [assigneeFilter, setAssigneeFilter] = useState('all');

  const queueItems = [
    {
      id: 1,
      type: 'activity',
      title: 'Kitchen Science Experiments',
      thumbnail: '🧪',
      flagReason: 'Safety concerns',
      description: 'User reported potential safety issues with chemical mixing instructions',
      reporter: 'ParentUser123',
      priority: 'high',
      status: 'pending',
      assignee: 'admin_sarah',
      createdAt: '2024-01-15T10:30:00Z',
      flagCount: 3
    },
    {
      id: 2,
      type: 'collection',
      title: 'Advanced Chemistry Set',
      thumbnail: '⚗️',
      flagReason: 'Age inappropriate',
      description: 'Collection contains activities marked for older children but listed for 3-5 years',
      reporter: 'TeacherMom',
      priority: 'medium',
      status: 'pending',
      assignee: null,
      createdAt: '2024-01-15T09:15:00Z',
      flagCount: 2
    },
    {
      id: 3,
      type: 'review',
      title: 'Rainbow Rice Sensory Bin',
      thumbnail: '🌈',
      flagReason: 'Inappropriate language',
      description: 'User review contains profanity and inappropriate content',
      reporter: 'CommunityMod',
      priority: 'low',
      status: 'in-review',
      assignee: 'admin_mike',
      createdAt: '2024-01-15T08:45:00Z',
      flagCount: 1
    },
    {
      id: 4,
      type: 'activity',
      title: 'Homemade Slime Recipe',
      thumbnail: '🟢',
      flagReason: 'Copyright violation',
      description: 'Content appears to be copied from another educational website without attribution',
      reporter: 'ContentCreator',
      priority: 'high',
      status: 'pending',
      assignee: 'admin_sarah',
      createdAt: '2024-01-15T07:20:00Z',
      flagCount: 5
    },
    {
      id: 5,
      type: 'user',
      title: 'User: ScienceDad123',
      thumbnail: '👤',
      flagReason: 'Spam behavior',
      description: 'User has been posting duplicate content and promotional material',
      reporter: 'AutoModerator',
      priority: 'medium',
      status: 'pending',
      assignee: null,
      createdAt: '2024-01-15T06:10:00Z',
      flagCount: 8
    }
  ];

  const admins = [
    { id: 'admin_sarah', name: 'Sarah Chen' },
    { id: 'admin_mike', name: 'Mike Rodriguez' },
    { id: 'admin_jen', name: 'Jennifer Kim' }
  ];

  const handleItemSelect = (itemId) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleSelectAll = () => {
    setSelectedItems(
      selectedItems.length === queueItems.length 
        ? [] 
        : queueItems.map(item => item.id)
    );
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'text-[#D32F2F] bg-[#FFEBEE]';
      case 'medium': return 'text-[#FF8F00] bg-[#FFF8E1]';
      case 'low': return 'text-[#388E3C] bg-[#E8F5E8]';
      default: return 'text-[#8C8C8C] bg-[#F5F5F5]';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'text-[#FF8F00] bg-[#FFF8E1]';
      case 'in-review': return 'text-[#1976D2] bg-[#E3F2FD]';
      case 'approved': return 'text-[#388E3C] bg-[#E8F5E8]';
      case 'rejected': return 'text-[#D32F2F] bg-[#FFEBEE]';
      default: return 'text-[#8C8C8C] bg-[#F5F5F5]';
    }
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'activity': return <FileText size={16} />;
      case 'collection': return <BarChart3 size={16} />;
      case 'review': return <Eye size={16} />;
      case 'user': return <User size={16} />;
      default: return <Flag size={16} />;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter'] flex">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium z-30">
        28
      </div>

      {/* Admin Sidebar */}
      <div className="w-64 bg-[#FFFFFF] shadow-sm border-r border-[#E8E8E8] flex-shrink-0">
        <div className="p-6">
          <h2 className="text-[18px] font-bold text-[#2C2C2C] mb-6">Admin Panel</h2>
          
          <nav className="space-y-2">
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-[#5C5C5C] hover:bg-[#F8F9F8] rounded-lg transition-colors">
              <BarChart3 size={18} />
              Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 bg-[#E8F5E8] text-[#2E7D32] rounded-lg font-medium">
              <Flag size={18} />
              Moderation
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-[#5C5C5C] hover:bg-[#F8F9F8] rounded-lg transition-colors">
              <Users size={18} />
              User Management
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-[#5C5C5C] hover:bg-[#F8F9F8] rounded-lg transition-colors">
              <FileText size={18} />
              Content Analytics
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-[#5C5C5C] hover:bg-[#F8F9F8] rounded-lg transition-colors">
              <Shield size={18} />
              System Health
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-[#5C5C5C] hover:bg-[#F8F9F8] rounded-lg transition-colors">
              <Settings size={18} />
              Settings
            </a>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <header className="bg-[#FAFAFA] border-b border-[#E8E8E8] px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] mb-2 tracking-[-0.3px]">
                Content Moderation Queue
              </h1>
              <div className="flex items-center gap-4">
                <p className="text-[16px] text-[#5C5C5C]">
                  {queueItems.length} items pending review
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#D32F2F] rounded-full"></div>
                  <span className="text-[14px] text-[#8C8C8C]">
                    {queueItems.filter(item => item.priority === 'high').length} high priority
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {selectedItems.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-[14px] text-[#5C5C5C]">{selectedItems.length} selected</span>
                  <button className="bg-[#388E3C] text-white h-10 px-4 rounded-lg font-medium hover:bg-[#2E7D32] transition-colors">
                    Bulk Approve
                  </button>
                  <button className="bg-[#D32F2F] text-white h-10 px-4 rounded-lg font-medium hover:bg-[#B71C1C] transition-colors">
                    Bulk Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* Filter Controls */}
          <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-medium text-[#2C2C2C]">Filters</h3>
              <button className="text-[14px] text-[#66BB6A] hover:text-[#2E7D32] transition-colors">
                Clear All
              </button>
            </div>
            
            <div className="grid md:grid-cols-4 gap-4">
              <div>
                <label className="block text-[12px] font-medium text-[#8C8C8C] mb-2">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-[#E8E8E8] focus:border-[#2E7D32] bg-[#FFFFFF] text-[#2C2C2C] outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="in-review">In Review</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              
              <div>
                <label className="block text-[12px] font-medium text-[#8C8C8C] mb-2">Priority</label>
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-[#E8E8E8] focus:border-[#2E7D32] bg-[#FFFFFF] text-[#2C2C2C] outline-none"
                >
                  <option value="all">All Priorities</option>
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
              </div>
              
              <div>
                <label className="block text-[12px] font-medium text-[#8C8C8C] mb-2">Assignee</label>
                <select
                  value={assigneeFilter}
                  onChange={(e) => setAssigneeFilter(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-[#E8E8E8] focus:border-[#2E7D32] bg-[#FFFFFF] text-[#2C2C2C] outline-none"
                >
                  <option value="all">All Assignees</option>
                  <option value="unassigned">Unassigned</option>
                  {admins.map(admin => (
                    <option key={admin.id} value={admin.id}>{admin.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-[12px] font-medium text-[#8C8C8C] mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8C8C8C]" size={14} />
                  <input
                    type="text"
                    placeholder="Search content..."
                    className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#E8E8E8] focus:border-[#2E7D32] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Queue Table */}
          <div className="bg-[#FFFFFF] rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] overflow-hidden">
            {/* Table Header */}
            <div className="border-b border-[#E8E8E8] px-6 py-4 bg-[#F8F9F8]">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-1">
                  <input
                    type="checkbox"
                    checked={selectedItems.length === queueItems.length}
                    onChange={handleSelectAll}
                    className="w-4 h-4 text-[#2E7D32] rounded border-[#CCCCCC] focus:ring-[#2E7D32]"
                  />
                </div>
                <div className="col-span-3 text-[12px] font-medium text-[#8C8C8C] uppercase tracking-wider">
                  Content
                </div>
                <div className="col-span-2 text-[12px] font-medium text-[#8C8C8C] uppercase tracking-wider">
                  Flag Reason
                </div>
                <div className="col-span-1 text-[12px] font-medium text-[#8C8C8C] uppercase tracking-wider">
                  Priority
                </div>
                <div className="col-span-1 text-[12px] font-medium text-[#8C8C8C] uppercase tracking-wider">
                  Status
                </div>
                <div className="col-span-2 text-[12px] font-medium text-[#8C8C8C] uppercase tracking-wider">
                  Assignee
                </div>
                <div className="col-span-2 text-[12px] font-medium text-[#8C8C8C] uppercase tracking-wider">
                  Actions
                </div>
              </div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-[#F0F0F0]">
              {queueItems.map((item) => (
                <div key={item.id} className="px-6 py-4 hover:bg-[#F8F9F8] transition-colors duration-200">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    {/* Checkbox */}
                    <div className="col-span-1">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(item.id)}
                        onChange={() => handleItemSelect(item.id)}
                        className="w-4 h-4 text-[#2E7D32] rounded border-[#CCCCCC] focus:ring-[#2E7D32]"
                      />
                    </div>

                    {/* Content */}
                    <div className="col-span-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#E8F5E8] rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                          {item.thumbnail}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            {getTypeIcon(item.type)}
                            <h4 className="text-[14px] font-medium text-[#2C2C2C] truncate">{item.title}</h4>
                          </div>
                          <p className="text-[12px] text-[#8C8C8C]">
                            {item.flagCount} flag{item.flagCount !== 1 ? 's' : ''} • {formatDate(item.createdAt)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Flag Reason */}
                    <div className="col-span-2">
                      <p className="text-[14px] font-medium text-[#2C2C2C] mb-1">{item.flagReason}</p>
                      <p className="text-[12px] text-[#8C8C8C] line-clamp-2">{item.description}</p>
                    </div>

                    {/* Priority */}
                    <div className="col-span-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-[10px] font-medium ${getPriorityColor(item.priority)}`}>
                        {item.priority.toUpperCase()}
                      </span>
                    </div>

                    {/* Status */}
                    <div className="col-span-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-[10px] font-medium ${getStatusColor(item.status)}`}>
                        {item.status.replace('-', ' ').toUpperCase()}
                      </span>
                    </div>

                    {/* Assignee */}
                    <div className="col-span-2">
                      {item.assignee ? (
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-[#E8F5E8] rounded-full flex items-center justify-center">
                            <User size={12} className="text-[#2E7D32]" />
                          </div>
                          <span className="text-[12px] text-[#2C2C2C]">
                            {admins.find(admin => admin.id === item.assignee)?.name || item.assignee}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[12px] text-[#8C8C8C]">Unassigned</span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="col-span-2">
                      <div className="flex items-center gap-2">
                        <button className="bg-[#388E3C] text-white h-8 px-3 rounded-lg text-[12px] font-medium hover:bg-[#2E7D32] transition-colors flex items-center gap-1">
                          <CheckCircle size={12} />
                          Approve
                        </button>
                        <button className="bg-[#D32F2F] text-white h-8 px-3 rounded-lg text-[12px] font-medium hover:bg-[#B71C1C] transition-colors flex items-center gap-1">
                          <XCircle size={12} />
                          Reject
                        </button>
                        <button className="w-8 h-8 bg-[#F8F9F8] rounded-lg flex items-center justify-center hover:bg-[#E8F5E8] transition-colors">
                          <Eye size={12} className="text-[#8C8C8C]" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6">
            <p className="text-[14px] text-[#8C8C8C]">
              Showing 1-{queueItems.length} of {queueItems.length} items
            </p>
            <div className="flex items-center gap-2">
              <button className="px-3 py-2 text-[14px] text-[#8C8C8C] hover:text-[#2E7D32] transition-colors">
                Previous
              </button>
              <button className="w-8 h-8 bg-[#2E7D32] text-white rounded-lg text-[14px] font-medium">
                1
              </button>
              <button className="w-8 h-8 bg-[#F8F9F8] text-[#8C8C8C] rounded-lg text-[14px] hover:bg-[#E8F5E8] transition-colors">
                2
              </button>
              <button className="px-3 py-2 text-[14px] text-[#8C8C8C] hover:text-[#2E7D32] transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen13State1ModerationQueue; 