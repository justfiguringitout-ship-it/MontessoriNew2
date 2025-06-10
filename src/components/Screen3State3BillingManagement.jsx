import React, { useState } from 'react';
import { BookOpen, CreditCard, Plus, Edit3, Trash2, Download, Lock, Shield, AlertTriangle, ChevronRight } from 'lucide-react';

const Screen3State3BillingManagement = () => {
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const paymentMethods = [
    {
      id: 1,
      type: 'visa',
      last4: '4242',
      expiryMonth: '12',
      expiryYear: '25',
      isDefault: true
    },
    {
      id: 2,
      type: 'mastercard',
      last4: '8888',
      expiryMonth: '06',
      expiryYear: '26',
      isDefault: false
    }
  ];

  const invoiceHistory = [
    { id: 1, date: 'Feb 15, 2024', amount: '$9.99', status: 'Paid', invoice: 'INV-2024-002', period: 'Feb 15 - Mar 15, 2024' },
    { id: 2, date: 'Jan 15, 2024', amount: '$9.99', status: 'Paid', invoice: 'INV-2024-001', period: 'Jan 15 - Feb 15, 2024' },
    { id: 3, date: 'Dec 15, 2023', amount: '$9.99', status: 'Paid', invoice: 'INV-2023-012', period: 'Dec 15, 2023 - Jan 15, 2024' },
    { id: 4, date: 'Nov 15, 2023', amount: '$9.99', status: 'Paid', invoice: 'INV-2023-011', period: 'Nov 15 - Dec 15, 2023' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9F8] font-['Inter']">
      {/* Screen Number */}
      <div className="absolute top-4 left-4 bg-[#2E7D32] text-white px-3 py-1 rounded-full text-sm font-medium">
        8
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
      <div className="max-w-4xl mx-auto px-8 pt-12 pb-20">
        {/* Page Header */}
        <div className="mb-8">
          <nav className="text-[14px] text-[#8C8C8C] mb-2">
            <span>Dashboard</span> <span className="mx-2">›</span> 
            <span>Subscription</span> <span className="mx-2">›</span> 
            <span className="text-[#2E7D32]">Billing Management</span>
          </nav>
          <h1 className="text-[32px] leading-[40px] font-bold text-[#2C2C2C] tracking-[-0.3px]">
            Billing Management
          </h1>
        </div>

        {/* Security Banner */}
        <div className="bg-[#E8F5E8] rounded-2xl p-4 mb-8 flex items-center gap-3">
          <Shield className="text-[#2E7D32]" size={24} />
          <div>
            <p className="text-[14px] font-medium text-[#2E7D32]">Your payments are secure</p>
            <p className="text-[12px] text-[#2E7D32]">All transactions are encrypted and processed by Stripe</p>
          </div>
        </div>

        {/* Payment Methods Section */}
        <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] tracking-[-0.1px]">
              Payment Methods
            </h2>
            <button
              onClick={() => setShowAddPayment(!showAddPayment)}
              className="bg-[#E8F5E8] text-[#2E7D32] h-10 px-4 rounded-[10px] font-medium text-base tracking-[0.2px] hover:bg-[#A5D6A7] transition-all duration-300 flex items-center gap-2"
            >
              <Plus size={16} />
              Add Payment Method
            </button>
          </div>

          {/* Payment Method Cards */}
          <div className="space-y-4">
            {paymentMethods.map((method) => (
              <div key={method.id} className="bg-[#F8F9F8] rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-[#FFFFFF] w-12 h-8 rounded-lg flex items-center justify-center border border-[#E8E8E8]">
                    <CreditCard className="text-[#2E7D32]" size={20} />
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-[#2C2C2C]">
                      {method.type.charAt(0).toUpperCase() + method.type.slice(1)} •••• {method.last4}
                      {method.isDefault && (
                        <span className="ml-2 text-[12px] bg-[#2E7D32] text-white px-2 py-0.5 rounded-full">
                          Default
                        </span>
                      )}
                    </p>
                    <p className="text-[12px] text-[#8C8C8C]">
                      Expires {method.expiryMonth}/{method.expiryYear}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors p-2">
                    <Edit3 size={16} />
                  </button>
                  {!method.isDefault && (
                    <button className="text-[#FF8F00] hover:text-[#D32F2F] transition-colors p-2">
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Add Payment Form */}
          {showAddPayment && (
            <div className="mt-6 p-6 bg-[#F8F9F8] rounded-xl border-2 border-dashed border-[#A5D6A7]">
              <h3 className="text-[18px] font-medium text-[#2C2C2C] mb-4">Add New Payment Method</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Card number"
                  className="w-full h-[52px] px-4 py-[14px] rounded-[10px] border-[1.5px] border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none"
                />
                <input
                  type="text"
                  placeholder="Cardholder name"
                  className="w-full h-[52px] px-4 py-[14px] rounded-[10px] border-[1.5px] border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none"
                />
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full h-[52px] px-4 py-[14px] rounded-[10px] border-[1.5px] border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none"
                />
                <input
                  type="text"
                  placeholder="CVC"
                  className="w-full h-[52px] px-4 py-[14px] rounded-[10px] border-[1.5px] border-[#CCCCCC] focus:border-[#2E7D32] focus:shadow-[0_0_0_3px_rgba(232,245,232,1)] bg-[#FFFFFF] text-[#2C2C2C] placeholder-[#8C8C8C] transition-all duration-200 outline-none"
                />
              </div>
              <div className="flex items-center gap-3">
                <button className="bg-[#2E7D32] text-[#FAFAFA] h-11 px-4 rounded-xl font-medium text-base tracking-[0.2px] shadow-[0_2px_8px_rgba(46,125,50,0.16)] hover:bg-[#1B5E20] hover:shadow-[0_4px_12px_rgba(46,125,50,0.24)] transition-all duration-300 flex items-center gap-2">
                  <Lock size={16} />
                  Save Payment Method
                </button>
                <button 
                  onClick={() => setShowAddPayment(false)}
                  className="text-[#8C8C8C] hover:text-[#2C2C2C] transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Invoice History Section */}
        <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] mb-8">
          <h2 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] tracking-[-0.1px] mb-6">
            Invoice History
          </h2>
          
          <div className="space-y-4">
            {invoiceHistory.map((invoice) => (
              <div key={invoice.id} className="bg-[#F8F9F8] rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-[#E8F5E8] w-10 h-10 rounded-lg flex items-center justify-center">
                    <Download className="text-[#2E7D32]" size={20} />
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-[#2C2C2C]">
                      {invoice.invoice} • {invoice.amount}
                    </p>
                    <p className="text-[12px] text-[#8C8C8C]">
                      {invoice.date} • {invoice.period}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[12px] bg-[#E8F5E8] text-[#2E7D32] px-3 py-1 rounded-full">
                    {invoice.status}
                  </span>
                  <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors flex items-center gap-1">
                    <Download size={16} />
                    <span className="text-[14px]">Download</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subscription Controls */}
        <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E8E8E8] mb-8">
          <h2 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] tracking-[-0.1px] mb-6">
            Subscription Controls
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-[#F8F9F8] rounded-xl">
              <div>
                <p className="text-[16px] font-medium text-[#2C2C2C]">Billing Address</p>
                <p className="text-[14px] text-[#8C8C8C]">Update your billing information</p>
              </div>
              <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-[#F8F9F8] rounded-xl">
              <div>
                <p className="text-[16px] font-medium text-[#2C2C2C]">Tax Information</p>
                <p className="text-[14px] text-[#8C8C8C]">Download tax documents and receipts</p>
              </div>
              <button className="text-[#66BB6A] hover:text-[#2E7D32] transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border-2 border-[#FF8F00]">
          <div className="flex items-start gap-3 mb-4">
            <AlertTriangle className="text-[#FF8F00] mt-1" size={24} />
            <div>
              <h2 className="text-[22px] leading-[28px] font-semibold text-[#2C2C2C] tracking-[-0.1px]">
                Danger Zone
              </h2>
              <p className="text-[14px] text-[#8C8C8C] mt-1">
                These actions cannot be undone. Please proceed with caution.
              </p>
            </div>
          </div>
          
          <div className="bg-[#FFF8F0] rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[16px] font-medium text-[#2C2C2C]">Cancel Subscription</p>
                <p className="text-[14px] text-[#8C8C8C]">
                  You'll lose access to premium features at the end of your current billing period
                </p>
              </div>
              <button
                onClick={() => setShowCancelConfirm(!showCancelConfirm)}
                className="border-2 border-[#FF8F00] text-[#FF8F00] bg-transparent h-10 px-4 rounded-xl font-medium text-base tracking-[0.2px] hover:bg-[#FFF8F0] transition-all duration-300"
              >
                Cancel Subscription
              </button>
            </div>
            
            {showCancelConfirm && (
              <div className="mt-4 p-4 bg-[#FFFFFF] rounded-xl border border-[#FF8F00]">
                <p className="text-[14px] text-[#2C2C2C] mb-4">
                  Are you sure you want to cancel your subscription? This action cannot be undone.
                </p>
                <div className="flex gap-3">
                  <button className="bg-[#D32F2F] text-[#FFFFFF] h-10 px-4 rounded-xl font-medium text-base tracking-[0.2px] hover:bg-[#B71C1C] transition-all duration-300">
                    Yes, Cancel Subscription
                  </button>
                  <button 
                    onClick={() => setShowCancelConfirm(false)}
                    className="text-[#8C8C8C] hover:text-[#2C2C2C] transition-colors px-4"
                  >
                    Keep Subscription
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Screen3State3BillingManagement; 