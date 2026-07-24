import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import CourseScreen from '../screens/CourseScreen';
import CourseDetailScreen from '../screens/CourseDetailScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: '#1976D2',
        },
        headerTintColor: '#fff',

        tabBarActiveTintColor: '#1976D2',
        tabBarInactiveTintColor: 'gray',

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Beranda') {
            iconName = 'home';
          } else if (route.name === 'Matkul') {
            iconName = 'book';
          } else if (route.name === 'Progres') {
            iconName = 'stats-chart';
          } else {
            iconName = 'person';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Beranda"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Matkul"
        component={CourseScreen}
      />

      <Tab.Screen
        name="Progres"
        component={ProgressScreen}
      />

      <Tab.Screen
        name="Profil"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
      />

      <Stack.Screen
        name="Main"
        component={BottomTabs}
      />

      <Stack.Screen
        name="Detail"
        component={CourseDetailScreen}
        options={{
          headerShown: true,
          title: 'Detail Mata Kuliah',
          headerStyle: {
            backgroundColor: '#1976D2',
          },
          headerTintColor: '#fff',
        }}
      />
    </Stack.Navigator>
  );
}