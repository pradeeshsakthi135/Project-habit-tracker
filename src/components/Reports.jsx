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

export default function Reports({ habits }) {
  const today = new Date().toDateString();
  const totalHabits = habits.length;
  const totalCompletions = habits.reduce((sum, h) => sum + h.completedDates.length, 0);
  const completedToday = habits.filter(h => h.completedDates.includes(today)).length;
  
  // Calculate monthly data
  const getLast30Days = () => {
    const days = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date.toDateString());
    }
    return days;
  };

  const last30Days = getLast30Days();
  const monthlyData = last30Days.map(date => {
    const completionsOnDate = habits.filter(h => h.completedDates.includes(date)).length;
    return { date, completions: completionsOnDate };
  });

  // Best performing habits
  const habitPerformance = habits.map(habit => ({
    name: habit.name,
    completions: habit.completedDates.length,
    streak: calculateStreak(habit.completedDates),
    category: habit.category || 'other'
  })).sort((a, b) => b.completions - a.completions);

  // Weekly summary
  const getLast7DaysData = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toDateString();
      const completions = habits.filter(h => h.completedDates.includes(dateStr)).length;
      days.push({
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        completions,
        total: totalHabits
      });
    }
    return days;
  };

  const weeklyData = getLast7DaysData();
  const weeklyCompletions = weeklyData.reduce((sum, d) => sum + d.completions, 0);
  const weeklyPossible = totalHabits * 7;
  const weeklyPercentage = weeklyPossible > 0 ? Math.round((weeklyCompletions / weeklyPossible) * 100) : 0;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">📊 Reports & Analytics</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="text-sm opacity-90 mb-1">This Week</div>
          <div className="text-4xl font-bold mb-2">{weeklyPercentage}%</div>
          <div className="text-sm opacity-90">{weeklyCompletions} of {weeklyPossible} completed</div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="text-sm opacity-90 mb-1">Total Completions</div>
          <div className="text-4xl font-bold mb-2">{totalCompletions}</div>
          <div className="text-sm opacity-90">All time</div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="text-sm opacity-90 mb-1">Today</div>
          <div className="text-4xl font-bold mb-2">{completedToday}/{totalHabits}</div>
          <div className="text-sm opacity-90">Habits completed</div>
        </div>
      </div>

      {/* Weekly Progress Chart */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Last 7 Days Activity</h2>
        <div className="space-y-3">
          {weeklyData.map((day, index) => {
            const percentage = day.total > 0 ? (day.completions / day.total) * 100 : 0;
            return (
              <div key={index}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{day.day}</span>
                  <span className="text-sm text-gray-600">{day.completions}/{day.total}</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Monthly Heatmap */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">30-Day Activity Heatmap</h2>
        <div className="grid grid-cols-10 gap-2">
          {monthlyData.map((day, index) => {
            const intensity = day.completions > 0 
              ? Math.min(day.completions / totalHabits, 1) 
              : 0;
            const bgColor = intensity === 0 
              ? 'bg-gray-100' 
              : intensity < 0.33 
              ? 'bg-green-200' 
              : intensity < 0.66 
              ? 'bg-green-400' 
              : 'bg-green-600';
            
            return (
              <div
                key={index}
                className={`h-8 rounded ${bgColor} transition-all hover:scale-110`}
                title={`${day.date}: ${day.completions} completions`}
              />
            );
          })}
        </div>
        <div className="flex items-center justify-end gap-2 mt-4 text-xs text-gray-600">
          <span>Less</span>
          <div className="w-4 h-4 bg-gray-100 rounded"></div>
          <div className="w-4 h-4 bg-green-200 rounded"></div>
          <div className="w-4 h-4 bg-green-400 rounded"></div>
          <div className="w-4 h-4 bg-green-600 rounded"></div>
          <span>More</span>
        </div>
      </div>

      {/* Top Performing Habits */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Habit Performance</h2>
        {habitPerformance.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No habits to display</p>
        ) : (
          <div className="space-y-3">
            {habitPerformance.map((habit, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{getCategoryIcon(habit.category)}</span>
                  <div>
                    <div className="font-semibold text-gray-800">{habit.name}</div>
                    <div className="text-sm text-gray-600">
                      {habit.completions} completions · {habit.streak} day streak
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-purple-600">#{index + 1}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}