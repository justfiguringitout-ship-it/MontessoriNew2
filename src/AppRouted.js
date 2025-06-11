import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { SubscriptionGate } from './components/auth/SubscriptionGate';
import DeveloperNav from './components/DeveloperNav';
import AboutPage from './components/AboutPage';

// Import screen components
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
import ForgotPasswordForm from './components/auth/ForgotPasswordForm';
import ResetPasswordForm from './components/auth/ResetPasswordForm';
import ColoringPageGenerator from './components/ColoringPageGenerator';
import DiscoverPage from './components/DiscoverPage';

import './App.css';

function AppRouted({ setShowRouted }) {
  return (
    <AuthProvider>
      <Router>
        <div className="bg-[#F8F9F8] min-h-screen">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Screen1State1Landing setShowRouted={setShowRouted} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/auth/login" element={<Screen1State2SignIn />} />
            <Route path="/auth/register" element={<Screen1State3Registration />} />
            <Route path="/auth/forgot-password" element={<ForgotPasswordForm />} />
            <Route path="/auth/reset-password" element={<ResetPasswordForm />} />
            <Route path="/auth/verify-pending" element={<Screen2State1EmailPending />} />
            <Route path="/auth/verify-success" element={<Screen2State2EmailSuccess />} />
            
            {/* Protected Routes - Require Authentication */}
            <Route path="/subscription" element={
              <ProtectedRoute>
                <Screen3State1SubscriptionDashboard />
              </ProtectedRoute>
            } />
            <Route path="/subscription/plans" element={
              <ProtectedRoute>
                <Screen3State2PlanComparison />
              </ProtectedRoute>
            } />
            <Route path="/subscription/billing" element={
              <ProtectedRoute>
                <Screen3State3BillingManagement />
              </ProtectedRoute>
            } />
            <Route path="/auth/subscription-required" element={<Screen3State2PlanComparison />} />
            
            {/* Temporarily allow access to some screens for demo purposes */}
            <Route path="/generators" element={<ProtectedRoute><Screen6State1GeneratorCategories /></ProtectedRoute>} />
            <Route path="/generators/word-worksheets/customize" element={<ProtectedRoute><Screen7State1WordWorksheetCustomization /></ProtectedRoute>} />
            <Route path="/generators/math-worksheets/customize" element={<ProtectedRoute><Screen7State2MathWorksheetCustomization /></ProtectedRoute>} />
            <Route path="/generators/complete" element={<ProtectedRoute><Screen7State3GenerationComplete /></ProtectedRoute>} />
            
            <Route path="/generate" element={<ProtectedRoute><Screen4State1InputCollection /></ProtectedRoute>} />
            <Route path="/generate/customize" element={<ProtectedRoute><Screen4State2ActivityCustomization /></ProtectedRoute>} />
            <Route path="/generate/progress" element={<Screen4State3GenerationProgress />} />
            <Route path="/generate/results" element={<Screen5State1ActivityResults />} />
            
            <Route path="/library" element={<Screen8State1PersonalContentLibrary />} />
            <Route path="/library/content/:id" element={<Screen8State2ContentDetailView />} />
            
            <Route path="/discover" element={<Screen9State1DiscoveryDashboard />} />
            <Route path="/discover/search" element={<Screen9State2SearchResults />} />
            <Route path="/discover/activity/:id" element={<Screen9State3ActivityDetailPage />} />
            
            <Route path="/collections" element={<Screen10State1CollectionsOverview />} />
            
            <Route path="/admin" element={<Screen12State1MainDashboard />} />
            <Route path="/admin/moderation" element={<Screen13State1ModerationQueue />} />
            <Route path="/admin/analytics" element={<Screen14State1BusinessAnalytics />} />
            
            {/* Temp route for coloring page generator */}
            <Route path="/generators/coloring" element={<ProtectedRoute><ColoringPageGenerator /></ProtectedRoute>} />
            <Route path="/discover" element={<DiscoverPage />} />

            {/* Default redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          
          {/* Developer Navigation - Always visible */}
          <DeveloperNav />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default AppRouted;