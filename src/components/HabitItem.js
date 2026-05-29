import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useHabits } from '../context/HabitContext';

export default function HabitItem({ habit }) {
  const { toggleHabit, deleteHabit } = useHabits();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.habitInfo}
        onPress={() => toggleHabit(habit.id)}
      >
        <View style={[styles.checkbox, habit.completed && styles.checked]}>
          {habit.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={[styles.habitName, habit.completed && styles.completedText]}>
          {habit.name}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => deleteHabit(habit.id)} style={styles.deleteButton}>
        <Text style={styles.deleteText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  habitInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  checked: {
    backgroundColor: '#4CAF50',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  habitName: {
    fontSize: 16,
    color: '#333',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  deleteButton: {
    padding: 8,
  },
  deleteText: {
    fontSize: 20,
  },
});