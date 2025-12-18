import React from 'react';
import { Flame } from 'lucide-react';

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

export default function Streak({ habits }) {
  const sortedHabits = [...habits].sort((a, b) => 
    calculateStreak(b.completedDates) - calculateStreak(a.completedDates)
  );

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">🔥 Streak Leaderboard</h1>
      
      {habits.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <Flame className="mx-auto mb-4 text-gray-300" size={64} />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No streaks yet</h3>
          <p className="text-gray-500">Start completing habits to build your streaks!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedHabits.map((habit, index) => {
            const streak = calculateStreak(habit.completedDates);
            const isTopThree = index < 3;
            
            return (
              <div key={habit.id} className={`bg-white rounded-xl shadow-lg p-6 ${isTopThree ? 'ring-2 ring-yellow-400' : ''}`}>
                <div className="flex items-center gap-4">
                  <div className={`text-3xl font-bold ${isTopThree ? 'text-yellow-500' : 'text-gray-400'}`}>
                    #{index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{getCategoryIcon(habit.category || 'other')}</span>
                      <h3 className="text-xl font-semibold text-gray-800">{habit.name}</h3>
                      {isTopThree && <span className="text-2xl">🏆</span>}
                    </div>
                    <div className="flex gap-4 text-sm text-gray-600">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(habit.category || 'other')}`}>
                        {(habit.category || 'other').charAt(0).toUpperCase() + (habit.category || 'other').slice(1)}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold text-orange-500 mb-1">{streak}</div>
                    <div className="text-sm text-gray-600">day streak</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}