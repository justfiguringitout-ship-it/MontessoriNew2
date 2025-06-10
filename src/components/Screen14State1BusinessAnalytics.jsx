import React, { useState } from 'react';
import { Settings, Users, FileText, BarChart3, Shield, Flag, DollarSign, TrendingUp, TrendingDown, Calendar, Globe, PieChart, Activity, Star, Eye } from 'lucide-react';

const Screen14State1BusinessAnalytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const revenueData = {
    mrr: 24750,
    mrrGrowth: 8.5,
    conversions: 156,
    conversionRate: 3.2,
    churn: 2.1,
    arpu: 89.50,
    ltv: 847
  };

  const userMetrics = {
    totalUsers: 12450,
    activeUsers: 9230,
    newUsers: 1567,
    retentionRate: 74.2,
    engagementScore: 8.3
  };

  const contentMetrics = {
    totalGenerations: 45230,
    successRate: 97.2,
    avgRating: 4.6,
    popularTypes: [
      { type: 'Science Activities', count: 12450, percentage: 27.5 },
      { type: 'Math Worksheets', count: 10890, percentage: 24.1 },
      { type: 'Art & Crafts', count: 9120, percentage: 20.2 },
      { type: 'Language', count: 7890, percentage: 17.4 },
      { type: 'Music & Movement', count: 4880, percentage: 10.8 }
    ]
  };

  const geographicData = [
    { country: 'United States', users: 5670, percentage: 45.5, revenue: 14250 },
    { country: 'Canada', users: 1890, percentage: 15.2, revenue: 4680 },
    { country: 'United Kingdom', users: 1245, percentage: 10.0, revenue: 3120 },
    { country: 'Australia', users: 980, percentage: 7.9, revenue: 2450 },
    { country: 'Germany', users: 756, percentage: 6.1, revenue: 1890 },
    { country: 'Others', users: 1909, percentage: 15.3, revenue: 3810 }
  ];

  const monthlyTrends = [
    { month: 'Jul', revenue: 18500, users: 8900, conversions: 112 },
    { month: 'Aug', revenue: 19800, users: 9450, conversions: 128 },
    { month: 'Sep', revenue: 21200, users: 10100, conversions: 145 },
    { month: 'Oct', revenue: 22600, users: 10800, conversions: 156 },
    { month: 'Nov', revenue: 23900, users: 11400, conversions: 167 },
    { month: 'Dec', revenue: 24750, users: 12450, conversions: 178 }
  ];

  const cohortData = [
    { period: 'Week 1', retention: 100 },
    { period: 'Week 2', retention: 89 },
    { period: 'Week 3', retention: 82 },
    { period: 'Week 4', retention: 78 },
    { period: 'Week 5', retention: 74 },
    { period: 'Week 6', retention: 72 }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatPercentage = (value) => {
    return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
  };

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter'] flex">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium z-30">
        31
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
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-[#5C5C5C] hover:bg-[#F8F9F8] rounded-lg transition-colors">
              <Flag size={18} />
              Moderation
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-[#5C5C5C] hover:bg-[#F8F9F8] rounded-lg transition-colors">
              <Users size={18} />
              User Management
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 bg-[#E8F5E8] text-[#2E7D32] rounded-lg font-medium">
              <FileText size={18} />
              Analytics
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
                Business Analytics
              </h1>
              <p className="text-[16px] text-[#5C5C5C]">
                Revenue, user growth, and platform performance insights
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="h-10 px-3 rounded-lg border border-[#E8E8E8] focus:border-[#2E7D32] bg-[#FFFFFF] text-[#2C2C2C] outline-none"
              >
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
                <option value="1y">Last Year</option>
              </select>
              <button className="bg-[#2E7D32] text-white h-10 px-4 rounded-lg font-medium hover:bg-[#1B5E20] transition-colors">
                Export Report
              </button>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* Revenue Dashboard */}
          <div className="mb-8">
            <h2 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] mb-6 tracking-[-0.1px]">
              Revenue Overview
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
                <div className="flex items-center justify-between mb-3">
                  <DollarSign className="text-[#2E7D32]" size={24} />
                  <TrendingUp className="text-[#388E3C]" size={16} />
                </div>
                <p className="text-[24px] font-bold text-[#2C2C2C] mb-1">{formatCurrency(revenueData.mrr)}</p>
                <p className="text-[14px] text-[#8C8C8C] mb-1">Monthly Recurring Revenue</p>
                <p className="text-[12px] text-[#388E3C]">{formatPercentage(revenueData.mrrGrowth)} from last month</p>
              </div>

              <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
                <div className="flex items-center justify-between mb-3">
                  <TrendingUp className="text-[#66BB6A]" size={24} />
                  <Activity className="text-[#388E3C]" size={16} />
                </div>
                <p className="text-[24px] font-bold text-[#2C2C2C] mb-1">{revenueData.conversions}</p>
                <p className="text-[14px] text-[#8C8C8C] mb-1">Conversions This Month</p>
                <p className="text-[12px] text-[#388E3C]">{revenueData.conversionRate}% conversion rate</p>
              </div>

              <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
                <div className="flex items-center justify-between mb-3">
                  <Users className="text-[#42A5F5]" size={24} />
                  <TrendingDown className="text-[#FF8F00]" size={16} />
                </div>
                <p className="text-[24px] font-bold text-[#2C2C2C] mb-1">{revenueData.churn}%</p>
                <p className="text-[14px] text-[#8C8C8C] mb-1">Monthly Churn Rate</p>
                <p className="text-[12px] text-[#FF8F00]">-0.3% from last month</p>
              </div>

              <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
                <div className="flex items-center justify-between mb-3">
                  <DollarSign className="text-[#FFA726]" size={24} />
                  <TrendingUp className="text-[#388E3C]" size={16} />
                </div>
                <p className="text-[24px] font-bold text-[#2C2C2C] mb-1">{formatCurrency(revenueData.arpu)}</p>
                <p className="text-[14px] text-[#8C8C8C] mb-1">Average Revenue Per User</p>
                <p className="text-[12px] text-[#388E3C]">+5.2% from last month</p>
              </div>
            </div>

            {/* Revenue Chart */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[18px] font-medium text-[#2C2C2C]">Revenue Trend</h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedMetric('revenue')}
                    className={`px-3 py-1 rounded-lg text-[12px] font-medium transition-colors ${
                      selectedMetric === 'revenue' 
                        ? 'bg-[#2E7D32] text-white' 
                        : 'bg-[#F8F9F8] text-[#8C8C8C] hover:text-[#2E7D32]'
                    }`}
                  >
                    Revenue
                  </button>
                  <button
                    onClick={() => setSelectedMetric('users')}
                    className={`px-3 py-1 rounded-lg text-[12px] font-medium transition-colors ${
                      selectedMetric === 'users' 
                        ? 'bg-[#2E7D32] text-white' 
                        : 'bg-[#F8F9F8] text-[#8C8C8C] hover:text-[#2E7D32]'
                    }`}
                  >
                    Users
                  </button>
                </div>
              </div>
              
              <div className="h-64 flex items-end justify-between gap-4">
                {monthlyTrends.map((month, index) => {
                  const value = selectedMetric === 'revenue' ? month.revenue : month.users;
                  const maxValue = selectedMetric === 'revenue' ? 25000 : 13000;
                  const height = (value / maxValue) * 100;
                  
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div className="w-full flex flex-col items-center">
                        <div 
                          className="w-full bg-[#2E7D32] rounded-t-lg transition-all duration-500 hover:bg-[#66BB6A] cursor-pointer"
                          style={{ height: `${height}%` }}
                        ></div>
                        <div className="text-[10px] text-[#8C8C8C] mt-2">{month.month}</div>
                        <div className="text-[12px] font-medium text-[#2C2C2C]">
                          {selectedMetric === 'revenue' ? formatCurrency(value) : value.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {/* User Analytics */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-6">User Growth & Retention</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-4 bg-[#E8F5E8] rounded-xl">
                  <p className="text-[20px] font-bold text-[#2E7D32]">{userMetrics.totalUsers.toLocaleString()}</p>
                  <p className="text-[12px] text-[#8C8C8C]">Total Users</p>
                </div>
                <div className="text-center p-4 bg-[#E3F2FD] rounded-xl">
                  <p className="text-[20px] font-bold text-[#1976D2]">{userMetrics.activeUsers.toLocaleString()}</p>
                  <p className="text-[12px] text-[#8C8C8C]">Active Users</p>
                </div>
                <div className="text-center p-4 bg-[#FFF8E1] rounded-xl">
                  <p className="text-[20px] font-bold text-[#FF8F00]">{userMetrics.newUsers.toLocaleString()}</p>
                  <p className="text-[12px] text-[#8C8C8C]">New Users (30d)</p>
                </div>
                <div className="text-center p-4 bg-[#F3E5F5] rounded-xl">
                  <p className="text-[20px] font-bold text-[#9C27B0]">{userMetrics.retentionRate}%</p>
                  <p className="text-[12px] text-[#8C8C8C]">Retention Rate</p>
                </div>
              </div>

              <div>
                <h4 className="text-[14px] font-medium text-[#2C2C2C] mb-3">Cohort Retention</h4>
                <div className="space-y-2">
                  {cohortData.map((cohort, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <span className="text-[12px] text-[#8C8C8C] w-16">{cohort.period}</span>
                      <div className="flex-1 bg-[#F0F0F0] rounded-full h-2 overflow-hidden">
                        <div 
                          className="h-full bg-[#2E7D32] transition-all duration-500"
                          style={{ width: `${cohort.retention}%` }}
                        ></div>
                      </div>
                      <span className="text-[12px] font-medium text-[#2C2C2C] w-10">{cohort.retention}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Content Analytics */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-6">Content Performance</h3>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <p className="text-[20px] font-bold text-[#2E7D32]">{contentMetrics.totalGenerations.toLocaleString()}</p>
                  <p className="text-[12px] text-[#8C8C8C]">Total Generations</p>
                </div>
                <div className="text-center">
                  <p className="text-[20px] font-bold text-[#388E3C]">{contentMetrics.successRate}%</p>
                  <p className="text-[12px] text-[#8C8C8C]">Success Rate</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Star className="text-[#FFA726] fill-current" size={16} />
                    <span className="text-[20px] font-bold text-[#FFA726]">{contentMetrics.avgRating}</span>
                  </div>
                  <p className="text-[12px] text-[#8C8C8C]">Avg Rating</p>
                </div>
              </div>

              <div>
                <h4 className="text-[14px] font-medium text-[#2C2C2C] mb-3">Popular Content Types</h4>
                <div className="space-y-3">
                  {contentMetrics.popularTypes.map((type, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <span className="text-[12px] text-[#2C2C2C] min-w-0 truncate">{type.type}</span>
                        <div className="flex-1 bg-[#F0F0F0] rounded-full h-2 overflow-hidden">
                          <div 
                            className="h-full bg-[#66BB6A] transition-all duration-500"
                            style={{ width: `${type.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-right ml-3">
                        <p className="text-[12px] font-medium text-[#2C2C2C]">{type.count.toLocaleString()}</p>
                        <p className="text-[10px] text-[#8C8C8C]">{type.percentage}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Geographic Distribution */}
          <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
            <div className="flex items-center gap-3 mb-6">
              <Globe className="text-[#2E7D32]" size={24} />
              <h3 className="text-[18px] font-medium text-[#2C2C2C]">Geographic Distribution</h3>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {geographicData.map((country, index) => (
                <div key={index} className="p-4 border border-[#E8E8E8] rounded-xl hover:border-[#2E7D32] transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-[14px] font-medium text-[#2C2C2C]">{country.country}</h4>
                    <span className="text-[12px] text-[#8C8C8C]">{country.percentage}%</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-[#8C8C8C]">Users:</span>
                      <span className="text-[#2C2C2C] font-medium">{country.users.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-[#8C8C8C]">Revenue:</span>
                      <span className="text-[#2C2C2C] font-medium">{formatCurrency(country.revenue)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen14State1BusinessAnalytics; 