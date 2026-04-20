import React from 'react';

function calculateStreak(dates) {
  if (dates.length === 0) return 0;
  const sortedDates = dates.sort();
  let streak = 1;
  for (let i = sortedDates.length - 1; i > 0; i--) {
    const current = new Date(sortedDates[i]);
    const prev = new Date(sortedDates[i - 1]);
    const diff = (current - prev) / (1000 * 60 * 60 * 24);
    if (diff === 1) streak++;
    else break;
  }
  return streak;
}

function HabitCard({ habit, onDelete, onToggle }) {
  const today = new Date().toISOString().split('T')[0];
  const isCompleted = habit.completedDates.includes(today);
  const streak = calculateStreak(habit.completedDates);

  return (
    <div className={`habit-card ${isCompleted ? 'completed' : ''}`}>
      <h3>{habit.name}</h3>
      <p>Streak: {streak} days</p>
      <button onClick={onToggle}>{isCompleted ? 'Undo' : 'Complete'}</button>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}

export default HabitCard;

