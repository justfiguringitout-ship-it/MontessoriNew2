import React, { useState, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Menu } from 'lucide-react';

// Import all screen components
import Screen1State1Landing from './components/Screen1State1Landing';
import Screen1State2SignIn from './components/Screen1State2SignIn';
import Screen1State3Registration from './components/Screen1State3Registration';
import Screen2State1EmailPending from './components/Screen2State1EmailPending';
import Screen2State2EmailSuccess from './components/Screen2State2EmailSuccess';
import Screen3State1SubscriptionDashboard from './components/Screen3State1SubscriptionDashboard';
import Screen3State2PlanComparison from './components/Screen3State2PlanComparison';
import Screen3State3BillingManagement from './components/Screen3State3BillingManagement';
import Screen4State1InputCollection from './components/Screen4State1InputCollection';
import Screen4State2ActivityCustomization from './components/Screen4State2ActivityCustomization';
import Screen4State3GenerationProgress from './components/Screen4State3GenerationProgress';
import Screen5State1ActivityResults from './components/Screen5State1ActivityResults';
import Screen6State1GeneratorCategories from './components/Screen6State1GeneratorCategories';
import Screen6State2CategorySelected from './components/Screen6State2CategorySelected';
import Screen7State1WordWorksheetCustomization from './components/Screen7State1WordWorksheetCustomization';
import Screen7State2MathWorksheetCustomization from './components/Screen7State2MathWorksheetCustomization';
import Screen7State3GenerationComplete from './components/Screen7State3GenerationComplete';
import Screen8State1PersonalContentLibrary from './components/Screen8State1PersonalContentLibrary';
import Screen8State2ContentDetailView from './components/Screen8State2ContentDetailView';
import Screen9State1DiscoveryDashboard from './components/Screen9State1DiscoveryDashboard';
import Screen9State2SearchResults from './components/Screen9State2SearchResults';
import Screen9State3ActivityDetailPage from './components/Screen9State3ActivityDetailPage';
import Screen10State1CollectionsOverview from './components/Screen10State1CollectionsOverview';
import Screen12State1MainDashboard from './components/Screen12State1MainDashboard';
import Screen13State1ModerationQueue from './components/Screen13State1ModerationQueue';
import Screen14State1BusinessAnalytics from './components/Screen14State1BusinessAnalytics';

const screens = [
  { component: Screen1State1Landing, name: "Landing Page", category: "Authentication" },
  { component: Screen1State2SignIn, name: "Sign In", category: "Authentication" },
  { component: Screen1State3Registration, name: "Registration", category: "Authentication" },
  { component: Screen2State1EmailPending, name: "Email Verification Pending", category: "Authentication" },
  { component: Screen2State2EmailSuccess, name: "Email Verification Success", category: "Authentication" },
  { component: Screen3State1SubscriptionDashboard, name: "Subscription Dashboard", category: "Subscription" },
  { component: Screen3State2PlanComparison, name: "Plan Comparison", category: "Subscription" },
  { component: Screen3State3BillingManagement, name: "Billing Management", category: "Subscription" },
  { component: Screen4State1InputCollection, name: "Activity Input Collection", category: "AI Generation" },
  { component: Screen4State2ActivityCustomization, name: "Activity Customization", category: "AI Generation" },
  { component: Screen4State3GenerationProgress, name: "Generation Progress", category: "AI Generation" },
  { component: Screen5State1ActivityResults, name: "Activity Results", category: "AI Generation" },
  { component: Screen5State1ActivityResults, name: "Activity Detail Modal", category: "AI Generation" },
  { component: Screen5State1ActivityResults, name: "Save to Collection", category: "AI Generation" },
  { component: Screen6State1GeneratorCategories, name: "Generator Categories", category: "Worksheets" },
  { component: Screen6State2CategorySelected, name: "Category Selected", category: "Worksheets" },
  { component: Screen7State1WordWorksheetCustomization, name: "Word Worksheet Customization", category: "Worksheets" },
  { component: Screen7State2MathWorksheetCustomization, name: "Math Worksheet Customization", category: "Worksheets" },
  { component: Screen7State3GenerationComplete, name: "Generation Complete", category: "Worksheets" },
  { component: Screen8State1PersonalContentLibrary, name: "Personal Content Library", category: "Content" },
  { component: Screen8State2ContentDetailView, name: "Content Detail View", category: "Content" },
  { component: Screen9State1DiscoveryDashboard, name: "Discovery Dashboard", category: "Discovery" },
  { component: Screen9State2SearchResults, name: "Search Results", category: "Discovery" },
  { component: Screen9State3ActivityDetailPage, name: "Activity Detail Page", category: "Discovery" },
  { component: Screen10State1CollectionsOverview, name: "Collections Overview", category: "Discovery" },
  { component: Screen12State1MainDashboard, name: "Admin Dashboard", category: "Admin" },
  { component: Screen13State1ModerationQueue, name: "Moderation Queue", category: "Admin" },
  { component: Screen14State1BusinessAnalytics, name: "Business Analytics", category: "Admin" },
];

function AppShowcase({ setShowRouted }) {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [showScreenList, setShowScreenList] = useState(false);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === 'ArrowLeft' && currentScreen > 0) {
        setCurrentScreen(currentScreen - 1);
      } else if (event.key === 'ArrowRight' && currentScreen < screens.length - 1) {
        setCurrentScreen(currentScreen + 1);
      } else if (event.key === 'Escape') {
        setShowScreenList(false);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentScreen]);

  const CurrentScreenComponent = screens[currentScreen].component;

  const nextScreen = () => {
    if (currentScreen < screens.length - 1) {
      setCurrentScreen(currentScreen + 1);
    }
  };

  const prevScreen = () => {
    if (currentScreen > 0) {
      setCurrentScreen(currentScreen - 1);
    }
  };

  const goToScreen = (index) => {
    setCurrentScreen(index);
    setShowScreenList(false);
  };

  return (
    <BrowserRouter>
      <div className="bg-[#F8F9F8] min-h-screen relative">
        {/* Navigation Header */}
        <div className="bg-[#2E7D32] text-white py-4 px-6 relative z-20">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-[24px] font-bold tracking-[-0.3px]">
                Montessori Activities - Screen Showcase
              </h1>
              <p className="text-[14px] opacity-90">
                Screen {currentScreen + 1} of {screens.length}: {screens[currentScreen].name}
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setShowScreenList(!showScreenList)}
                className="bg-white/20 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors flex items-center gap-2"
              >
                <Menu size={16} />
                All Screens
              </button>
              
              <button 
                onClick={() => setShowRouted(true)}
                className="bg-white text-[#2E7D32] px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Switch to Working App
              </button>
            </div>
          </div>
        </div>

        {/* Screen List Dropdown */}
        {showScreenList && (
          <div className="absolute top-16 right-6 bg-white rounded-lg shadow-lg border max-h-96 overflow-y-auto z-30 w-80">
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Navigate to Screen:</h3>
              <div className="space-y-1">
                {screens.map((screen, index) => (
                  <button
                    key={index}
                    onClick={() => goToScreen(index)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                      index === currentScreen 
                        ? 'bg-[#2E7D32] text-white' 
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <span className="font-medium">{index + 1}.</span> {screen.name}
                    <div className="text-xs opacity-75">{screen.category}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Controls - Fixed Position */}
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-4 bg-white rounded-full shadow-lg px-6 py-3 z-20">
          <button
            onClick={prevScreen}
            disabled={currentScreen === 0}
            className={`p-2 rounded-full transition-colors ${
              currentScreen === 0 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-[#2E7D32] text-white hover:bg-[#1B5E20]'
            }`}
          >
            <ChevronLeft size={20} />
          </button>
          
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">
              {currentScreen + 1} / {screens.length}
            </span>
            <div className="flex gap-1">
              {screens.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentScreen ? 'bg-[#2E7D32]' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          
          <button
            onClick={nextScreen}
            disabled={currentScreen === screens.length - 1}
            className={`p-2 rounded-full transition-colors ${
              currentScreen === screens.length - 1 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-[#2E7D32] text-white hover:bg-[#1B5E20]'
            }`}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Current Screen Display */}
        <div className="min-h-screen">
          <CurrentScreenComponent />
        </div>

        {/* Instructions */}
        <div className="fixed bottom-24 left-6 bg-white rounded-lg shadow-lg p-4 text-sm text-gray-600 max-w-xs z-20">
          <div className="font-medium text-gray-900 mb-2">Navigation:</div>
          <div className="space-y-1">
            <div>← → Arrow keys to navigate</div>
            <div>Click buttons below to navigate</div>
            <div>"All Screens" to jump to any screen</div>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default AppShowcase;