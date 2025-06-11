import React, { useState } from 'react';
import { BookOpen, Crown, TrendingUp, Calendar, FileText, Settings, ChevronDown, ChevronUp, Download } from 'lucide-react';
import { subscriptionAPI } from '../lib/api';

const Screen3State1SubscriptionDashboard = () => {
  const [showBillingHistory, setShowBillingHistory] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const currentPlan = {
    name: 'Starter',
    price: '$9',
    period: '/month',
    icon: <Crown className="text-[#FFA726]" size={24} />
  };

  const usageStats = {
    activitiesUsed: 6,
    activitiesLimit: 8,
    worksheetsGenerated: 18,
    nextBillingDate: 'March 15, 2024'
  };

  const handleManageBilling = async () => {
    setIsLoading(true);
    try {
      const response = await subscriptionAPI.createPortalSession();
      if (response.data.url) {
        window.location.href = response.data.url;
      } else {
        throw new Error('Could not retrieve customer portal URL.');
      }
    } catch (error) {
      console.error("Failed to create customer portal session:", error);
      const errorMessage = error.response?.data?.error || "An unexpected error occurred. Please try again.";
      alert(`Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const billingHistory = [
    { id: 1, date: 'Feb 15, 2024', amount: '$9.00', status: 'Paid', invoice: 'INV-2024-002' },
    { id: 2, date: 'Jan 15, 2024', amount: '$9.00', status: 'Paid', invoice: 'INV-2024-001' },
    { id: 3, date: 'Dec 15, 2023', amount: '$9.00', status: 'Paid', invoice: 'INV-2023-012' },
  ];

  const usagePercentage = (usageStats.activitiesUsed / usageStats.activitiesLimit) * 100;

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        6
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
                Activities
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Worksheets
              </button>
              <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors text-base font-medium">
                Subscription
              </button>
              <button className="text-[#5C5C5C] hover:text-[#2C2C2C] transition-colors text-base font-medium">
                Account
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8 pt-12 pb-20">
        {/* Page Header */}
        <div className="mb-8">
          <nav className="text-[14px] text-[#8C8C8C] mb-2">
            <span>Dashboard</span> <span className="mx-2">›</span> <span className="text-[#2E7D32]">Subscription & Usage</span>
          </nav>
          <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] tracking-[-0.3px]">
            Subscription & Usage
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Current Plan Card */}
          <div className="lg:col-span-2">
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_4px_16px_rgba(46,125,50,0.12)] border-2 border-[#E8F5E8] mb-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  {currentPlan.icon}
                  <div>
                    <h2 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] tracking-[-0.1px]">
                      {currentPlan.name} Plan
                    </h2>
                    <p className="text-[16px] text-[#5C5C5C]">
                      {currentPlan.price}{currentPlan.period} • Next billing: {usageStats.nextBillingDate}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="bg-[#2E7D32] text-[#FAFAFA] h-11 px-4 rounded-xl font-medium text-base tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300">
                    Upgrade Plan
                  </button>
                  <button 
                    onClick={handleManageBilling}
                    disabled={isLoading}
                    className="border-2 border-[#2E7D32] text-[#2E7D32] bg-transparent h-11 px-4 rounded-xl font-medium text-base tracking-[0.2px] hover:bg-[#E8F5E8] transition-all duration-300 flex items-center gap-2 disabled:opacity-50"
                  >
                    <Settings size={16} />
                    Manage Billing
                  </button>
                </div>
              </div>

              {/* Usage Progress */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-[16px] font-medium text-[#2C2C2C]">Monthly Activity Usage</h3>
                  <span className="text-[14px] text-[#5C5C5C]">
                    {usageStats.activitiesUsed} of {usageStats.activitiesLimit} used
                  </span>
                </div>
                <div className="w-full h-3 bg-[#E8E8E8] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#2E7D32] transition-all duration-500 ease-out"
                    style={{ width: `${usagePercentage}%` }}
                  ></div>
                </div>
                <p className="text-[12px] text-[#8C8C8C] mt-2">
                  {usageStats.activitiesLimit - usageStats.activitiesUsed} activities remaining this month
                </p>
              </div>
            </div>

            {/* Usage Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[#FFFFFF] rounded-2xl p-5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-[#E8F5E8] w-10 h-10 rounded-lg flex items-center justify-center">
                    <TrendingUp className="text-[#2E7D32]" size={20} />
                  </div>
                  <div>
                    <p className="text-[14px] text-[#8C8C8C]">Activities Generated</p>
                    <p className="text-[24px] font-bold text-[#2E7D32]">{usageStats.activitiesUsed}</p>
                  </div>
                </div>
                <p className="text-[12px] text-[#5C5C5C]">This month</p>
              </div>

              <div className="bg-[#FFFFFF] rounded-2xl p-5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-[#E8F5E8] w-10 h-10 rounded-lg flex items-center justify-center">
                    <FileText className="text-[#2E7D32]" size={20} />
                  </div>
                  <div>
                    <p className="text-[14px] text-[#8C8C8C]">Worksheets Created</p>
                    <p className="text-[24px] font-bold text-[#2E7D32]">{usageStats.worksheetsGenerated}</p>
                  </div>
                </div>
                <p className="text-[12px] text-[#5C5C5C]">This month</p>
              </div>

              <div className="bg-[#FFFFFF] rounded-2xl p-5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-[#E8F5E8] w-10 h-10 rounded-lg flex items-center justify-center">
                    <Calendar className="text-[#2E7D32]" size={20} />
                  </div>
                  <div>
                    <p className="text-[14px] text-[#8C8C8C]">Next Billing</p>
                    <p className="text-[14px] font-medium text-[#2E7D32]">Mar 15</p>
                  </div>
                </div>
                <p className="text-[12px] text-[#5C5C5C]">$9.00 will be charged</p>
              </div>
            </div>
          </div>

          {/* Billing History Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8]">
              <button
                onClick={() => setShowBillingHistory(!showBillingHistory)}
                className="w-full flex items-center justify-between mb-4"
              >
                <h3 className="text-[18px] leading-[24px] font-medium text-[#2C2C2C]">
                  Billing History
                </h3>
                {showBillingHistory ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>

              {showBillingHistory && (
                <div className="space-y-4">
                  {billingHistory.map((bill) => (
                    <div key={bill.id} className="bg-[#F8F9F8] rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[14px] font-medium text-[#2C2C2C]">{bill.amount}</span>
                        <span className="text-[12px] bg-[#E8F5E8] text-[#2E7D32] px-2 py-1 rounded-full">
                          {bill.status}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#8C8C8C] mb-2">{bill.date}</p>
                      <button className="flex items-center gap-1 text-[12px] text-[#66BB6A] hover:text-[#2E7D32] transition-colors">
                        <Download size={12} />
                        Download {bill.invoice}
                      </button>
                    </div>
                  ))}
                  
                  <button className="w-full text-[14px] text-[#66BB6A] hover:text-[#2E7D32] transition-colors py-2">
                    View All Invoices
                  </button>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] mt-6">
              <h3 className="text-[18px] leading-[24px] font-medium text-[#2C2C2C] mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button className="w-full text-left text-[14px] text-[#66BB6A] hover:text-[#2E7D32] transition-colors py-2 border-b border-[#E8E8E8] last:border-b-0">
                  Update Payment Method
                </button>
                <button className="w-full text-left text-[14px] text-[#66BB6A] hover:text-[#2E7D32] transition-colors py-2 border-b border-[#E8E8E8] last:border-b-0">
                  Change Billing Address
                </button>
                <button className="w-full text-left text-[14px] text-[#FF8F00] hover:text-[#D32F2F] transition-colors py-2">
                  Cancel Subscription
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen3State1SubscriptionDashboard; 