import React, { useState } from 'react';
import { Plus, Trash2, Calendar, TrendingUp, Award } from 'lucide-react';

// Helper functions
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

const getLast7Days = () => {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    days.push(date);
  }
  return days;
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

export default function Home({ habits, setHabits }) {
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitGoal, setNewHabitGoal] = useState('daily');
  const [newHabitCategory, setNewHabitCategory] = useState('health');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const today = new Date().toDateString();
  const last7Days = getLast7Days();

  const addHabit = () => {
    if (!newHabitName.trim()) return;

    const newHabit = {
      id: Date.now().toString(),
      name: newHabitName,
      goal: newHabitGoal,
      category: newHabitCategory,
      completedDates: [],
      createdAt: new Date().toISOString()
    };

    setHabits([...habits, newHabit]);
    setNewHabitName('');
    setNewHabitGoal('daily');
    setNewHabitCategory('health');
    setShowAddForm(false);
    setShowPreview(false);
  };

  const deleteHabit = (habitId) => {
    setHabits(habits.filter(h => h.id !== habitId));
  };

  const toggleHabitToday = (habitId) => {
    const updatedHabits = habits.map(habit => {
      if (habit.id === habitId) {
        const isCompleted = habit.completedDates.includes(today);
        return {
          ...habit,
          completedDates: isCompleted
            ? habit.completedDates.filter(date => date !== today)
            : [...habit.completedDates, today]
        };
      }
      return habit;
    });
    setHabits(updatedHabits);
  };

  const isDateCompleted = (habit, date) => {
    return habit.completedDates.includes(date.toDateString());
  };

  return (
    <>
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold text-gray-800">Habit Tracker</h1>
          <Award className="text-yellow-500" size={32} />
        </div>
        <p className="text-gray-600">Build better habits, one day at a time</p>
      </div>

      {/* Add Habit Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        {!showAddForm ? (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            <Plus size={20} />
            Add New Habit
          </button>
        ) : (
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Create New Habit</h2>
            
            <div className="space-y-4 mb-4">
              {/* Habit Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Habit Name *
                </label>
                <input
                  type="text"
                  value={newHabitName}
                  onChange={(e) => setNewHabitName(e.target.value)}
                  placeholder="e.g., Exercise, Read, Meditate"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Goal Frequency */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Goal Frequency
                </label>
                <select
                  value={newHabitGoal}
                  onChange={(e) => setNewHabitGoal(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">3-5 times per week</option>
                  <option value="occasional">Occasional</option>
                </select>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={newHabitCategory}
                  onChange={(e) => setNewHabitCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="health">💪 Health & Fitness</option>
                  <option value="productivity">⚡ Productivity</option>
                  <option value="mindfulness">🧘 Mindfulness</option>
                  <option value="learning">📚 Learning</option>
                  <option value="social">👥 Social</option>
                  <option value="other">⭐ Other</option>
                </select>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => setShowPreview(!showPreview)}
                disabled={!newHabitName.trim()}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </button>
              <button
                onClick={addHabit}
                disabled={!newHabitName.trim()}
                className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Add Habit
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setShowPreview(false);
                  setNewHabitName('');
                  setNewHabitGoal('daily');
                  setNewHabitCategory('health');
                }}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>

            
            {showPreview && newHabitName.trim() && (
              <div className="mt-6 p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                <h3 className="text-sm font-semibold text-purple-800 mb-3">Preview</h3>
                <div className="bg-white rounded-xl shadow p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{getCategoryIcon(newHabitCategory)}</span>
                        <h3 className="text-xl font-semibold text-gray-800">{newHabitName}</h3>
                      </div>
                      <div className="flex gap-2 mb-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(newHabitCategory)}`}>
                          {newHabitCategory.charAt(0).toUpperCase() + newHabitCategory.slice(1)}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
                          {newHabitGoal === 'daily' ? 'Daily Goal' : newHabitGoal === 'weekly' ? '3-5x per week' : 'Occasional'}
                        </span>
                      </div>
                      <div className="flex gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <TrendingUp size={16} className="text-orange-500" />
                          <span className="font-semibold">0 day streak</span>
                        </div>
                        <div><span className="font-semibold">0</span> total completions</div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex gap-2 justify-between">
                      {last7Days.map((date, index) => (
                        <div key={index} className="flex-1 text-center">
                          <div className="text-xs text-gray-500 mb-1">
                            {date.toLocaleDateString('en-US', { weekday: 'short' })}
                          </div>
                          <div className={`h-12 rounded-lg ${date.toDateString() === today ? 'bg-gray-200 border-2 border-purple-500' : 'bg-gray-100'}`} />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 w-0" />
                    </div>
                  </div>

                  <button className="w-full py-3 px-4 rounded-lg font-semibold bg-purple-600 text-white">
                    Mark as Complete Today
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {habits.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <Calendar className="mx-auto mb-4 text-gray-300" size={64} />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No habits yet</h3>
          <p className="text-gray-500">Add your first habit to start tracking!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {habits.map(habit => {
            const streak = calculateStreak(habit.completedDates);
            const completionRate = habit.completedDates.length > 0
              ? Math.round((habit.completedDates.length / Math.ceil((new Date() - new Date(habit.createdAt)) / (1000 * 60 * 60 * 24)) + 1) * 100)
              : 0;
            const isTodayCompleted = habit.completedDates.includes(today);

            return (
              <div key={habit.id} className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{getCategoryIcon(habit.category || 'other')}</span>
                      <h3 className="text-xl font-semibold text-gray-800">{habit.name}</h3>
                    </div>
                    <div className="flex gap-2 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(habit.category || 'other')}`}>
                        {(habit.category || 'other').charAt(0).toUpperCase() + (habit.category || 'other').slice(1)}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
                        {habit.goal === 'daily' ? 'Daily Goal' : habit.goal === 'weekly' ? '3-5x per week' : 'Occasional'}
                      </span>
                    </div>
                    <div className="flex gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <TrendingUp size={16} className="text-orange-500" />
                        <span className="font-semibold">{streak} day streak</span>
                      </div>
                      <div><span className="font-semibold">{habit.completedDates.length}</span> total completions</div>
                      <div><span className="font-semibold">{completionRate}%</span> completion rate</div>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteHabit(habit.id)}
                    className="text-red-500 hover:text-red-700 transition p-2"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>

                <div className="mb-4">
                  <div className="flex gap-2 justify-between">
                    {last7Days.map((date, index) => {
                      const isCompleted = isDateCompleted(habit, date);
                      const isToday = date.toDateString() === today;
                      
                      return (
                        <div key={index} className="flex-1 text-center">
                          <div className="text-xs text-gray-500 mb-1">
                            {date.toLocaleDateString('en-US', { weekday: 'short' })}
                          </div>
                          <div
                            className={`h-12 rounded-lg transition ${
                              isCompleted ? 'bg-green-500' : isToday ? 'bg-gray-200 border-2 border-purple-500' : 'bg-gray-100'
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500"
                      style={{ width: `${Math.min(completionRate, 100)}%` }}
                    />
                  </div>
                </div>

                <button
                  onClick={() => toggleHabitToday(habit.id)}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition ${
                    isTodayCompleted ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-purple-600 text-white hover:bg-purple-700'
                  }`}
                >
                  {isTodayCompleted ? '✓ Completed Today' : 'Mark as Complete Today'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}