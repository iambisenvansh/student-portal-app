// src/navigation/AppNavigator.js
import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import StudentHomeScreen from '../screens/StudentHomeScreen';
import TeacherHomeScreen from '../screens/TeacherHomeScreen';
import AdminHomeScreen from '../screens/AdminHomeScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  // simple: expo ka default light/dark theme use kar sakte ho
  const isDark = false; // agar tum Redux + ThemeToggle use kar rahe ho to yahan se theme lao

  return (
    <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Signup"
          component={SignupScreen}
          options={{ title: 'Sign Up' }}
        />
        <Stack.Screen
          name="StudentHome"
          component={StudentHomeScreen}
          options={{ title: 'Student Dashboard' }}
        />
        <Stack.Screen
          name="TeacherHome"
          component={TeacherHomeScreen}
          options={{ title: 'Teacher Dashboard' }}
        />
        <Stack.Screen
          name="AdminHome"
          component={AdminHomeScreen}
          options={{ title: 'Admin Dashboard' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
