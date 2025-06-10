import React, { useState } from 'react';
import { Settings, Users, FileText, BarChart3, Shield, AlertTriangle, CheckCircle, XCircle, Activity, TrendingUp, DollarSign, Eye, Clock, UserCheck, Flag } from 'lucide-react';

const Screen12State1MainDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('24h');

  const systemStatus = {
    overall: 'healthy',
    api: 'healthy',
    database: 'healthy',
    generation: 'warning',
    payment: 'healthy'
  };

  const metrics = {
    activeUsers24h: 2847,
    contentGenerations24h: 1923,
    successRate: 97.2,
    pendingModerations: 23,
    revenue24h: 3240,
    newSignups24h: 67,
    responseTime: 240,
    errorRate: 0.8
  };

  const alerts = [
    {
      id: 1,
      type: 'warning',
      title: 'High Content Generation Queue',
      message: 'Queue processing time increased by 40% in the last hour',
      time: '5 minutes ago',
      priority: 'medium'
    },
    {
      id: 2,
      type: 'error',
      title: 'Payment Processing Delay',
      message: 'Payment webhook responses timing out for Stripe',
      time: '12 minutes ago',
      priority: 'high'
    },
    {
      id: 3,
      type: 'info',
      title: 'Scheduled Maintenance',
      message: 'Database optimization scheduled for 2 AM EST',
      time: '1 hour ago',
      priority: 'low'
    }
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'moderation',
      action: 'Content approved',
      user: 'admin_sarah',
      details: 'Kitchen Science Lab activity',
      time: '2 minutes ago'
    },
    {
      id: 2,
      type: 'user',
      action: 'User suspended',
      user: 'admin_mike',
      details: 'Inappropriate content violation',
      time: '8 minutes ago'
    },
    {
      id: 3,
      type: 'system',
      action: 'Backup completed',
      user: 'system',
      details: 'Daily backup to AWS S3',
      time: '15 minutes ago'
    },
    {
      id: 4,
      type: 'revenue',
      action: 'Subscription upgraded',
      user: 'system',
      details: 'Premium plan conversion',
      time: '23 minutes ago'
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'healthy': return 'text-[#388E3C] bg-[#E8F5E8]';
      case 'warning': return 'text-[#FF8F00] bg-[#FFF8E1]';
      case 'error': return 'text-[#D32F2F] bg-[#FFEBEE]';
      default: return 'text-[#8C8C8C] bg-[#F5F5F5]';
    }
  };

  const getAlertColor = (type) => {
    switch(type) {
      case 'error': return 'border-l-[#D32F2F] bg-[#FFEBEE]';
      case 'warning': return 'border-l-[#FF8F00] bg-[#FFF8E1]';
      case 'info': return 'border-l-[#1976D2] bg-[#E3F2FD]';
      default: return 'border-l-[#8C8C8C] bg-[#F5F5F5]';
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter'] flex">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium z-30">
        26
      </div>

      {/* Admin Sidebar */}
      <div className="w-64 bg-[#FFFFFF] shadow-sm border-r border-[#E8E8E8] flex-shrink-0">
        <div className="p-6">
          <h2 className="text-[18px] font-bold text-[#2C2C2C] mb-6">Admin Panel</h2>
          
          <nav className="space-y-2">
            <a href="#" className="flex items-center gap-3 px-3 py-2 bg-[#E8F5E8] text-[#2E7D32] rounded-lg font-medium">
              <BarChart3 size={18} />
              Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-[#5C5C5C] hover:bg-[#F8F9F8] rounded-lg transition-colors">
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
                Admin Dashboard
              </h1>
              <p className="text-[16px] text-[#5C5C5C]">
                Monitor system health, user activity, and content moderation
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="h-10 px-3 rounded-lg border border-[#E8E8E8] focus:border-[#2E7D32] bg-[#FFFFFF] text-[#2C2C2C] outline-none"
              >
                <option value="1h">Last Hour</option>
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
              </select>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* System Status Header */}
          <div className="mb-8">
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] tracking-[-0.1px]">
                  System Status
                </h2>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${getStatusColor(systemStatus.overall)}`}>
                  <CheckCircle size={16} />
                  <span className="text-[14px] font-medium capitalize">{systemStatus.overall}</span>
                </div>
              </div>
              
              <div className="grid grid-cols-5 gap-4">
                {Object.entries(systemStatus).filter(([key]) => key !== 'overall').map(([service, status]) => (
                  <div key={service} className="text-center">
                    <div className={`w-12 h-12 rounded-xl mx-auto mb-2 flex items-center justify-center ${getStatusColor(status)}`}>
                      {status === 'healthy' ? <CheckCircle size={20} /> : 
                       status === 'warning' ? <AlertTriangle size={20} /> : 
                       <XCircle size={20} />}
                    </div>
                    <p className="text-[12px] font-medium text-[#2C2C2C] capitalize">{service}</p>
                    <p className={`text-[10px] capitalize ${
                      status === 'healthy' ? 'text-[#388E3C]' : 
                      status === 'warning' ? 'text-[#FF8F00]' : 
                      'text-[#D32F2F]'
                    }`}>
                      {status}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-3">
                <Users className="text-[#2E7D32]" size={24} />
                <TrendingUp className="text-[#388E3C]" size={16} />
              </div>
              <p className="text-[24px] font-bold text-[#2C2C2C] mb-1">{metrics.activeUsers24h.toLocaleString()}</p>
              <p className="text-[14px] text-[#8C8C8C]">Active Users (24h)</p>
              <p className="text-[12px] text-[#388E3C] mt-1">+12% from yesterday</p>
            </div>

            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-3">
                <FileText className="text-[#66BB6A]" size={24} />
                <Activity className="text-[#388E3C]" size={16} />
              </div>
              <p className="text-[24px] font-bold text-[#2C2C2C] mb-1">{metrics.contentGenerations24h.toLocaleString()}</p>
              <p className="text-[14px] text-[#8C8C8C]">Content Generations</p>
              <p className="text-[12px] text-[#388E3C] mt-1">+8% from yesterday</p>
            </div>

            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-3">
                <CheckCircle className="text-[#388E3C]" size={24} />
                <TrendingUp className="text-[#388E3C]" size={16} />
              </div>
              <p className="text-[24px] font-bold text-[#2C2C2C] mb-1">{metrics.successRate}%</p>
              <p className="text-[14px] text-[#8C8C8C]">Success Rate</p>
              <p className="text-[12px] text-[#388E3C] mt-1">+0.3% from yesterday</p>
            </div>

            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-3">
                <Flag className="text-[#FF8F00]" size={24} />
                <Clock className="text-[#FF8F00]" size={16} />
              </div>
              <p className="text-[24px] font-bold text-[#2C2C2C] mb-1">{metrics.pendingModerations}</p>
              <p className="text-[14px] text-[#8C8C8C]">Pending Moderations</p>
              <p className="text-[12px] text-[#FF8F00] mt-1">+5 from yesterday</p>
            </div>

            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-3">
                <DollarSign className="text-[#2E7D32]" size={24} />
                <TrendingUp className="text-[#388E3C]" size={16} />
              </div>
              <p className="text-[24px] font-bold text-[#2C2C2C] mb-1">${metrics.revenue24h.toLocaleString()}</p>
              <p className="text-[14px] text-[#8C8C8C]">Revenue (24h)</p>
              <p className="text-[12px] text-[#388E3C] mt-1">+15% from yesterday</p>
            </div>

            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-3">
                <UserCheck className="text-[#66BB6A]" size={24} />
                <TrendingUp className="text-[#388E3C]" size={16} />
              </div>
              <p className="text-[24px] font-bold text-[#2C2C2C] mb-1">{metrics.newSignups24h}</p>
              <p className="text-[14px] text-[#8C8C8C]">New Signups</p>
              <p className="text-[12px] text-[#388E3C] mt-1">+22% from yesterday</p>
            </div>

            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-3">
                <Activity className="text-[#42A5F5]" size={24} />
                <Clock className="text-[#42A5F5]" size={16} />
              </div>
              <p className="text-[24px] font-bold text-[#2C2C2C] mb-1">{metrics.responseTime}ms</p>
              <p className="text-[14px] text-[#8C8C8C]">Avg Response Time</p>
              <p className="text-[12px] text-[#42A5F5] mt-1">-15ms from yesterday</p>
            </div>

            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-3">
                <XCircle className="text-[#D32F2F]" size={24} />
                <Eye className="text-[#388E3C]" size={16} />
              </div>
              <p className="text-[24px] font-bold text-[#2C2C2C] mb-1">{metrics.errorRate}%</p>
              <p className="text-[14px] text-[#8C8C8C]">Error Rate</p>
              <p className="text-[12px] text-[#388E3C] mt-1">-0.2% from yesterday</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Alert Panel */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[18px] font-medium text-[#2C2C2C]">Critical Alerts</h3>
                <button className="text-[14px] text-[#66BB6A] hover:text-[#2E7D32] transition-colors">
                  View All
                </button>
              </div>
              
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div key={alert.id} className={`p-4 rounded-lg border-l-4 ${getAlertColor(alert.type)}`}>
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-[14px] font-medium text-[#2C2C2C]">{alert.title}</h4>
                      <span className={`text-[10px] px-2 py-1 rounded-full ${
                        alert.priority === 'high' ? 'bg-[#D32F2F] text-white' :
                        alert.priority === 'medium' ? 'bg-[#FF8F00] text-white' :
                        'bg-[#8C8C8C] text-white'
                      }`}>
                        {alert.priority}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#5C5C5C] mb-2">{alert.message}</p>
                    <p className="text-[10px] text-[#8C8C8C]">{alert.time}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[18px] font-medium text-[#2C2C2C]">Recent Activity</h3>
                <button className="text-[14px] text-[#66BB6A] hover:text-[#2E7D32] transition-colors">
                  View All
                </button>
              </div>
              
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      activity.type === 'moderation' ? 'bg-[#E8F5E8] text-[#2E7D32]' :
                      activity.type === 'user' ? 'bg-[#FFE8E8] text-[#D32F2F]' :
                      activity.type === 'system' ? 'bg-[#E3F2FD] text-[#1976D2]' :
                      'bg-[#FFF8E1] text-[#FF8F00]'
                    }`}>
                      {activity.type === 'moderation' ? <Flag size={14} /> :
                       activity.type === 'user' ? <Users size={14} /> :
                       activity.type === 'system' ? <Settings size={14} /> :
                       <DollarSign size={14} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] font-medium text-[#2C2C2C]">{activity.action}</p>
                      <p className="text-[12px] text-[#8C8C8C]">{activity.details}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-[#8C8C8C]">by {activity.user}</span>
                        <span className="text-[10px] text-[#8C8C8C]">•</span>
                        <span className="text-[10px] text-[#8C8C8C]">{activity.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8">
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-4">Quick Actions</h3>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <button className="bg-[#2E7D32] text-[#FAFAFA] h-12 px-4 rounded-xl font-medium text-base hover:bg-[#1B5E20] transition-all duration-300 flex items-center justify-center gap-2">
                  <Flag size={16} />
                  Review Queue
                </button>
                <button className="border-2 border-[#2E7D32] text-[#2E7D32] bg-transparent h-12 px-4 rounded-xl font-medium text-base hover:bg-[#E8F5E8] transition-all duration-300 flex items-center justify-center gap-2">
                  <Users size={16} />
                  User Management
                </button>
                <button className="bg-[#E8F5E8] text-[#2E7D32] h-10 px-4 rounded-lg font-medium hover:bg-[#A5D6A7] transition-colors flex items-center justify-center gap-2">
                  <BarChart3 size={16} />
                  View Analytics
                </button>
                <button className="bg-[#E8F5E8] text-[#2E7D32] h-10 px-4 rounded-lg font-medium hover:bg-[#A5D6A7] transition-colors flex items-center justify-center gap-2">
                  <Shield size={16} />
                  System Health
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen12State1MainDashboard; 