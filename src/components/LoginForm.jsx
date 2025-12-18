import React, { useState } from 'react';
import { LogIn, Award } from 'lucide-react';

export default function LoginForm({ setIsSignUp, setIsLoggedIn, setCurrentUser }) {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = () => {
    console.log('Login button clicked');
    setLoginError('');

    if (!loginEmail || !loginPassword) {
      console.log('Missing email or password');
      setLoginError('Please fill in all fields');
      return;
    }

    console.log('Attempting to login with email:', loginEmail);

    try {
      const storedUser = localStorage.getItem(`user:${loginEmail}`);
      
      if (!storedUser) {
        console.log('User not found in storage');
        setLoginError('User not found. Please sign up first.');
        return;
      }

      const user = JSON.parse(storedUser);
      console.log('User found:', user.name);
      
      if (user.password !== loginPassword) {
        console.log('Password incorrect');
        setLoginError('Incorrect password');
        return;
      }

      console.log('Password correct, saving session...');
      localStorage.setItem('current_user', JSON.stringify(user));
      
      console.log('Setting logged in state...');
      setCurrentUser(user);
      setIsLoggedIn(true);
      
      console.log('✅ Login successful!');
    } catch (error) {
      console.error('❌ Login error:', error);
      setLoginError('Error logging in. Please try again.');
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

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Welcome Back</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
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
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {loginError}
              </div>
            )}

            <button
              type="button"
              onClick={handleLogin}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-semibold"
            >
              <LogIn size={20} />
              Login
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(true);
                  setLoginError('');
                  console.log('Switched to signup form');
                }}
                className="text-purple-600 font-semibold hover:text-purple-700"
              >
                Sign Up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}