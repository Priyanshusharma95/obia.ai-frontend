import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import Layout from './components/Layout.jsx';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

// Public pages
import Home from './pages/Home.jsx';
import Features from './pages/Features.jsx';
import AIAnalysis from './pages/AIAnalysis.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';

// Protected pages
import Dashboard from './pages/Dashboard.jsx';
import TestsList from './pages/Tests.jsx';
import TakeTest from './pages/TakeTest.jsx';
import TestResults from './pages/TestResults.jsx';
import TestHistory from './pages/TestHistory.jsx';
import Leaderboard from './pages/Leaderboard.jsx';
import PracticeByTopic from './pages/PracticeByTopic.jsx';
import UserProfile from './pages/UserProfile.jsx';
import Analytics from './pages/Analytics.jsx';

// Layout wrapper component
const AppContent = () => {
  const location = useLocation();
  
  // Public routes that should show navbar instead of sidebar
  const publicRoutes = ['/', '/features', '/ai-analysis', '/about', '/contact', '/login', '/register'];
  const isPublicRoute = publicRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen">
      {isPublicRoute && <Navbar />}
      
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/ai-analysis" element={<AIAnalysis />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes with Sidebar Layout */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Layout><Dashboard /></Layout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/tests" 
          element={
            <ProtectedRoute>
              <Layout><TestsList /></Layout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/tests/:testId" 
          element={
            <ProtectedRoute>
              <TakeTest />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/tests/:testId/results/:resultId" 
          element={
            <ProtectedRoute>
              <Layout><TestResults /></Layout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/practice" 
          element={
            <ProtectedRoute>
              <Layout><PracticeByTopic /></Layout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/history" 
          element={
            <ProtectedRoute>
              <Layout><TestHistory /></Layout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/leaderboard" 
          element={
            <ProtectedRoute>
              <Layout><Leaderboard /></Layout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/analytics" 
          element={
            <ProtectedRoute>
              <Layout><Analytics /></Layout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <Layout><UserProfile /></Layout>
            </ProtectedRoute>
          } 
        />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
