import React from 'react';
import { Calendar, Award, TrendingUp, Flame } from 'lucide-react';

const calculateStreak = (completedDates) => {
  if (completedDates.length === 0) return 0;

  const sortedDates = completedDates
    .map(date => new Date(date))
    .sort((a, b) => b - a);

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < sortedDates.length; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(checkDate.getDate() - i);
    checkDate.setHours(0, 0, 0, 0);

    const dateStr = checkDate.toDateString();
    if (completedDates.includes(dateStr)) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

const getCategoryColor = (category) => {
  const colors = {
    health: 'bg-green-100 text-green-800',
    productivity: 'bg-blue-100 text-blue-800',
    mindfulness: 'bg-purple-100 text-purple-800',
    learning: 'bg-yellow-100 text-yellow-800',
    social: 'bg-pink-100 text-pink-800',
    other: 'bg-gray-100 text-gray-800'
  };
  return colors[category] || colors.other;
};

const getCategoryIcon = (category) => {
  const icons = {
    health: '💪',
    productivity: '⚡',
    mindfulness: '🧘',
    learning: '📚',
    social: '👥',
    other: '⭐'
  };
  return icons[category] || icons.other;
};

export default function Dashboard({ habits }) {
  const today = new Date().toDateString();
  const totalHabits = habits.length;
  const completedToday = habits.filter(h => h.completedDates.includes(today)).length;
  const totalCompletions = habits.reduce((sum, h) => sum + h.completedDates.length, 0);
  const avgStreak = habits.length > 0 
    ? Math.round(habits.reduce((sum, h) => sum + calculateStreak(h.completedDates), 0) / habits.length)
    : 0;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">Total Habits</span>
            <Calendar className="text-purple-500" size={24} />
          </div>
          <div className="text-3xl font-bold text-gray-800">{totalHabits}</div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">Completed Today</span>
            <Award className="text-green-500" size={24} />
          </div>
          <div className="text-3xl font-bold text-gray-800">{completedToday}/{totalHabits}</div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">Total Completions</span>
            <TrendingUp className="text-blue-500" size={24} />
          </div>
          <div className="text-3xl font-bold text-gray-800">{totalCompletions}</div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">Average Streak</span>
            <Flame className="text-orange-500" size={24} />
          </div>
          <div className="text-3xl font-bold text-gray-800">{avgStreak} days</div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Habits by Category</h2>
        <div className="space-y-3">
          {['health', 'productivity', 'mindfulness', 'learning', 'social', 'other'].map(cat => {
            const count = habits.filter(h => (h.category || 'other') === cat).length;
            const percentage = totalHabits > 0 ? (count / totalHabits) * 100 : 0;
            
            if (count === 0) return null;
            
            return (
              <div key={cat}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <span>{getCategoryIcon(cat)}</span>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </span>
                  <span className="text-sm text-gray-600">{count} habits</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Today's Progress</h2>
        {habits.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No habits yet. Add your first habit to get started!</p>
        ) : (
          <div className="space-y-2">
            {habits.map(habit => {
              const isCompleted = habit.completedDates.includes(today);
              return (
                <div key={habit.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{getCategoryIcon(habit.category || 'other')}</span>
                    <span className="font-medium text-gray-800">{habit.name}</span>
                  </div>
                  {isCompleted ? (
                    <span className="text-green-500 font-semibold">✓ Done</span>
                  ) : (
                    <span className="text-gray-400">Pending</span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}