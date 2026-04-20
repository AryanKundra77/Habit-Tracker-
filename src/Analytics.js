import React from 'react';

function Analytics({ habits }) {
  const today = new Date();
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(today.getDate() - i);
    return d.toISOString().split('T')[0];
  });

  const completedCounts = last7Days.map(day =>
    habits.filter(habit => habit.completedDates.includes(day)).length
  );

  return (
    <div className="analytics">
      <h2>Weekly Progress</h2>
      <p>Habits completed in last 7 days: {completedCounts.reduce((a, b) => a + b, 0)}</p>
      <div className="bar-chart">
        {completedCounts.map((count, i) => (
          <div key={i} className="bar" style={{ height: `${count * 20}px` }}>
            {count}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Analytics;