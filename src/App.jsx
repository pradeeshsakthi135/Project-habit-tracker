import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import Reports from './components/Reports';
import Streak from './components/Streak';
import Profile from './components/Profile';

export default function App() {
  const [habits, setHabits] = useState([]);
  const [activeTab, setActiveTab] = useState('home');
  
  // Authentication states
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Check if user is logged in on mount
  useEffect(() => {
    const checkAuth = () => {
      const user = localStorage.getItem('current_user');
      if (user) {
        const userData = JSON.parse(user);
        setCurrentUser(userData);
        setIsLoggedIn(true);
      }
    };
    checkAuth();
  }, []);

  // Load habits from localStorage on mount
  useEffect(() => {
    if (!isLoggedIn) return;
    
    const loadHabits = () => {
      const stored = localStorage.getItem('habits');
      if (stored) {
        setHabits(JSON.parse(stored));
      }
    };
    loadHabits();
  }, [isLoggedIn]);

  // Save habits to localStorage whenever they change
  useEffect(() => {
    if (habits.length > 0) {
      localStorage.setItem('habits', JSON.stringify(habits));
    }
  }, [habits]);

  const handleLogout = () => {
    localStorage.removeItem('current_user');
    setIsLoggedIn(false);
    setCurrentUser(null);
    setHabits([]);
    setActiveTab('home');
  };

  // Show login/signup page if not logged in
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
        {!isSignUp ? (
          <LoginForm 
            setIsSignUp={setIsSignUp}
            setIsLoggedIn={setIsLoggedIn}
            setCurrentUser={setCurrentUser}
          />
        ) : (
          <SignupForm 
            setIsSignUp={setIsSignUp}
            setIsLoggedIn={setIsLoggedIn}
            setCurrentUser={setCurrentUser}
          />
        )}
      </div>
    );
  }

  // Render content based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home habits={habits} setHabits={setHabits} />;
      case 'dashboard':
        return <Dashboard habits={habits} />;
      case 'reports':
        return <Reports habits={habits} />;
      case 'streak':
        return <Streak habits={habits} />;
      case 'profile':
        return <Profile habits={habits} currentUser={currentUser} />;
      default:
        return <Home habits={habits} setHabits={setHabits} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        handleLogout={handleLogout}
      />
      <div className="p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}