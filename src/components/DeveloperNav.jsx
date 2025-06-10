import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, Eye } from 'lucide-react';

const DeveloperNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const screens = [
    { id: 1, name: 'Landing Page', path: '/', description: 'Welcome & hero section' },
    { id: 'about', name: 'About Us', path: '/about', description: 'Company info & mission' },
    { id: 2, name: 'Sign In', path: '/auth/login', description: 'User login form' },
    { id: 3, name: 'Registration', path: '/auth/register', description: 'New user signup' },
    { id: 4, name: 'Email Pending', path: '/auth/verify-pending', description: 'Verification waiting' },
    { id: 5, name: 'Email Success', path: '/auth/verify-success', description: 'Email confirmed' },
    { id: 6, name: 'Subscription Dashboard', path: '/subscription', description: 'Plan management' },
    { id: 7, name: 'Plan Comparison', path: '/subscription/plans', description: 'Pricing modal' },
    { id: 8, name: 'Billing Management', path: '/subscription/billing', description: 'Payment settings' },
    { id: 9, name: 'Activity Input', path: '/generate', description: 'Start activity creation' },
    { id: 10, name: 'Activity Customization', path: '/generate/customize', description: 'Personalize activities' },
    { id: 11, name: 'Generation Progress', path: '/generate/progress', description: 'AI generation status' },
    { id: 12, name: 'Activity Results', path: '/generate/results', description: 'Generated activities' },
    { id: 15, name: 'Generator Categories', path: '/generators', description: 'Worksheet types' },
    { id: 16, name: 'Word Worksheets', path: '/generators/words', description: 'Word activities' },
    { id: 17, name: 'Word Customization', path: '/generators/words/customize', description: 'Word worksheet builder' },
    { id: 18, name: 'Math Customization', path: '/generators/math/customize', description: 'Math worksheet builder' },
    { id: 19, name: 'Generation Complete', path: '/generators/complete', description: 'Worksheet ready' },
    { id: 20, name: 'Content Library', path: '/library', description: 'Personal content' },
    { id: 21, name: 'Content Detail', path: '/library/content/123', description: 'Content viewer' },
    { id: 22, name: 'Discovery Dashboard', path: '/discover', description: 'Trending content' },
    { id: 23, name: 'Search Results', path: '/discover/search', description: 'Content search' },
    { id: 24, name: 'Activity Detail', path: '/discover/activity/123', description: 'Activity info' },
    { id: 25, name: 'Collections', path: '/collections', description: 'Content collections' },
    { id: 26, name: 'Admin Dashboard', path: '/admin', description: 'System overview' },
    { id: 27, name: 'Moderation Queue', path: '/admin/moderation', description: 'Content moderation' },
    { id: 28, name: 'Business Analytics', path: '/admin/analytics', description: 'Platform metrics' },
  ];

  const navigateToScreen = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 bg-[#2E7D32] text-white p-3 rounded-full shadow-lg hover:bg-[#1B5E20] transition-colors z-50"
        title="Developer Navigation"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Navigation Panel */}
      {isOpen && (
        <div className="fixed inset-y-0 right-0 w-96 bg-white shadow-2xl z-40 overflow-y-auto border-l border-gray-200">
          <div className="p-4 border-b border-gray-200 bg-[#2E7D32] text-white">
            <div className="flex items-center gap-2">
              <Eye size={20} />
              <h3 className="text-lg font-semibold">Developer Navigation</h3>
            </div>
            <p className="text-sm text-green-100 mt-1">Explore all 29 screens</p>
          </div>
          
          <div className="p-4">
            <div className="space-y-2">
              {screens.map((screen) => (
                <button
                  key={screen.id}
                  onClick={() => navigateToScreen(screen.path)}
                  className="w-full text-left p-3 rounded-lg hover:bg-gray-50 border border-gray-200 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">{screen.name}</div>
                      <div className="text-sm text-gray-500">{screen.description}</div>
                      <div className="text-xs text-gray-400 mt-1">{screen.path}</div>
                    </div>
                    <div className="text-xs bg-gray-100 px-2 py-1 rounded">
                      #{screen.id}
                    </div>
                  </div>
                </button>
              ))}
            </div>
            
            <div className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> Protected routes will redirect to login since backend isn't connected yet. Forms are functional but won't save data.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default DeveloperNav; 