import React, { useState, useEffect } from 'react';
import HabitCard from './HabitCard';
import Analytics from './Analytics';
import './App.css';

function App() {
  const [habits, setHabits] = useState([]);
  const [newHabit, setNewHabit] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  // Load habits from localStorage
  useEffect(() => {
    const storedHabits = JSON.parse(localStorage.getItem('habits'));
    if (storedHabits) setHabits(storedHabits);
  }, []);

  // Save habits to localStorage
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  const addHabit = () => {
    if (newHabit.trim() === '') return;
    setHabits([...habits, { name: newHabit, completedDates: [] }]);
    setNewHabit('');
  };

  const deleteHabit = (index) => {
    const updated = habits.filter((_, i) => i !== index);
    setHabits(updated);
  };

  const toggleComplete = (index) => {
    const today = new Date().toISOString().split('T')[0];
    const updatedHabits = [...habits];
    const habit = updatedHabits[index];

    if (!habit.completedDates.includes(today)) {
      habit.completedDates.push(today);
    } else {
      habit.completedDates = habit.completedDates.filter(date => date !== today);
    }
    setHabits(updatedHabits);
  };

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <header>
        <h1>Habit Tracker</h1>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </header>

      <div className="add-habit">
        <input
          type="text"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          placeholder="Enter new habit"
        />
        <button onClick={addHabit}>Add Habit</button>
      </div>

      <div className="habit-list">
        {habits.map((habit, index) => (
          <HabitCard
            key={index}
            habit={habit}
            onDelete={() => deleteHabit(index)}
            onToggle={() => toggleComplete(index)}
          />
        ))}
      </div>

      <Analytics habits={habits} />
    </div>
  );
}

export default App;