import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import Navbar           from './components/Navbar';
import Footer           from './components/Footer';
import Hero             from './components/Hero';
import ValueP           from './components/ValuePropositionSection';
import OurServices      from './components/OurServices';
import HowWeTest        from './components/HowWeTest';
import EngagementModels from './components/EngagementModels';
import ToolsStack       from './components/ToolsStack';
import SocialProof      from './components/SocialProof';
import FAQSection       from './components/FAQSection';
import FinalCTA         from './components/FinalCTA';
import ServicePage      from './components/ServicePage';
import Login            from './components/Login';
import Dashboard        from './components/Dashboard';
import NotFound         from './components/NotFound';

function MainLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          backgroundColor: '#F9FAFB',
        }}
      >
        <div
          style={{
            width: 36, height: 36, borderRadius: '50%',
            border: '4px solid #E0E7FF',
            borderTopColor: '#4F46E5',
            animation: 'pr-spin 0.75s linear infinite',
          }}
        />
        <style>{`@keyframes pr-spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      {/* Public pages with site layout */}
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={
            <main>
              <Hero />
              <ValueP />
              <OurServices />
              <HowWeTest />
              <EngagementModels />
              <ToolsStack />
              <SocialProof />
              <FAQSection />
              <FinalCTA />
            </main>
          }
        />
        <Route path="/services/:slug" element={<ServicePage />} />
      </Route>

      {/* Standalone pages */}
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
