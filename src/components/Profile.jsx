import React from 'react';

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

export default function Profile({ habits, currentUser }) {
  const today = new Date().toDateString();
  const totalHabits = habits.length;
  const totalCompletions = habits.reduce((sum, h) => sum + h.completedDates.length, 0);
  const longestStreak = habits.length > 0 
    ? Math.max(...habits.map(h => calculateStreak(h.completedDates)))
    : 0;
  const completedToday = habits.filter(h => h.completedDates.includes(today)).length;

  return (
    <div>
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {currentUser?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{currentUser?.name || 'User'}</h1>
            <p className="text-gray-600">{currentUser?.email || ''}</p>
          </div>
        </div>

        {/* Achievement Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-3xl font-bold text-purple-600">{totalHabits}</div>
            <div className="text-sm text-gray-600 mt-1">Total Habits</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-3xl font-bold text-green-600">{totalCompletions}</div>
            <div className="text-sm text-gray-600 mt-1">Completions</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-3xl font-bold text-orange-600">{longestStreak}</div>
            <div className="text-sm text-gray-600 mt-1">Best Streak</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-3xl font-bold text-blue-600">{completedToday}</div>
            <div className="text-sm text-gray-600 mt-1">Today</div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">🏆 Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`p-4 rounded-lg border-2 ${totalHabits >= 1 ? 'bg-yellow-50 border-yellow-400' : 'bg-gray-50 border-gray-200'}`}>
            <div className="text-3xl mb-2">🎯</div>
            <div className="font-semibold text-gray-800">First Step</div>
            <div className="text-sm text-gray-600">Create your first habit</div>
          </div>
          <div className={`p-4 rounded-lg border-2 ${totalHabits >= 5 ? 'bg-yellow-50 border-yellow-400' : 'bg-gray-50 border-gray-200'}`}>
            <div className="text-3xl mb-2">💪</div>
            <div className="font-semibold text-gray-800">Habit Builder</div>
            <div className="text-sm text-gray-600">Create 5 habits</div>
          </div>
          <div className={`p-4 rounded-lg border-2 ${longestStreak >= 7 ? 'bg-yellow-50 border-yellow-400' : 'bg-gray-50 border-gray-200'}`}>
            <div className="text-3xl mb-2">🔥</div>
            <div className="font-semibold text-gray-800">Week Warrior</div>
            <div className="text-sm text-gray-600">7 day streak</div>
          </div>
          <div className={`p-4 rounded-lg border-2 ${totalCompletions >= 50 ? 'bg-yellow-50 border-yellow-400' : 'bg-gray-50 border-gray-200'}`}>
            <div className="text-3xl mb-2">⭐</div>
            <div className="font-semibold text-gray-800">Consistency King</div>
            <div className="text-sm text-gray-600">50 total completions</div>
          </div>
        </div>
      </div>
    </div>
  );
}