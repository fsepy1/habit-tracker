import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HabitContext = createContext();

export const useHabits = () => useContext(HabitContext);

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState([]);

  // Загрузка данных при запуске
  useEffect(() => {
    loadHabits();
  }, []);

  // Сохранение при изменении
  useEffect(() => {
    saveHabits();
  }, [habits]);

  const loadHabits = async () => {
    try {
      const saved = await AsyncStorage.getItem('habits');
      if (saved) {
        setHabits(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Ошибка загрузки:', error);
    }
  };

  const saveHabits = async () => {
    try {
      await AsyncStorage.setItem('habits', JSON.stringify(habits));
    } catch (error) {
      console.error('Ошибка сохранения:', error);
    }
  };

  const addHabit = (name) => {
    const newHabit = {
      id: Date.now(),
      name: name,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setHabits([...habits, newHabit]);
  };

  const toggleHabit = (id) => {
    setHabits(
      habits.map(habit =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit
      )
    );
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter(habit => habit.id !== id));
  };

  return (
    <HabitContext.Provider value={{
      habits,
      addHabit,
      toggleHabit,
      deleteHabit,
    }}>
      {children}
    </HabitContext.Provider>
  );
};