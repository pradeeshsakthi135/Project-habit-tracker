import React, { useState } from 'react';
import { UserPlus, Award } from 'lucide-react';

export default function SignupForm({ setIsSignUp, setIsLoggedIn, setCurrentUser }) {
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupError, setSignupError] = useState('');

  const handleSignup = () => {
    console.log('Signup button clicked');
    setSignupError('');

    if (!signupName || !signupEmail || !signupPassword) {
      console.log('Missing required fields');
      setSignupError('Please fill in all fields');
      return;
    }

    if (signupPassword.length < 6) {
      console.log('Password too short');
      setSignupError('Password must be at least 6 characters');
      return;
    }

    console.log('Attempting to sign up with:', signupName, signupEmail);

    try {
      const existingUser = localStorage.getItem(`user:${signupEmail}`);

      if (existingUser) {
        console.log('User already exists');
        setSignupError('User already exists. Please login instead.');
        return;
      }

      const newUser = {
        name: signupName,
        email: signupEmail,
        password: signupPassword,
        createdAt: new Date().toISOString()
      };

      console.log('Creating new user:', newUser.name);
      localStorage.setItem(`user:${signupEmail}`, JSON.stringify(newUser));
      localStorage.setItem('current_user', JSON.stringify(newUser));
      
      console.log('Setting logged in state...');
      setCurrentUser(newUser);
      setIsLoggedIn(true);
      
      console.log('✅ Signup successful!');
    } catch (error) {
      console.error('❌ Signup error:', error);
      setSignupError('Error creating account. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Award className="text-purple-600" size={48} />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">HabitFlow</h1>
          <p className="text-gray-600">Build better habits, one day at a time</p>
        </div>

        {/* Signup Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Create Account</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                placeholder="Your Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSignup()}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <p className="text-xs text-gray-500 mt-1">Must be at least 6 characters</p>
            </div>

            {signupError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {signupError}
              </div>
            )}

            <button
              type="button"
              onClick={handleSignup}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-semibold text-lg"
            >
              <UserPlus size={20} />
              Create My Account
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 text-center">
            <p className="text-gray-600 text-sm">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(false);
                  setSignupError('');
                  console.log('Switched to login form');
                }}
                className="text-purple-600 font-semibold hover:text-purple-700 underline"
              >
                Switch to Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}