import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { HabitProvider } from './src/context/HabitContext';
import HomeScreen from './src/screens/HomeScreen';
import AddHabitScreen from './src/screens/AddHabitScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <HabitProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'Мои привычки' }}
          />
          <Stack.Screen 
            name="AddHabit" 
            component={AddHabitScreen} 
            options={{ title: 'Добавить привычку' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </HabitProvider>
  );
}