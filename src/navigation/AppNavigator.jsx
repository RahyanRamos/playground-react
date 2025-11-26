// src/navigation/AppNavigator.jsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { PlaygroundScreen } from '../screens/PlaygroundScreen';
import { ConceptsScreen } from '../screens/ConceptsScreen';

const Stack = createNativeStackNavigator();

export function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: '#020617' },
        headerTintColor: '#E5E7EB',
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: '#020617' },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'React Native Playground' }}
      />
      <Stack.Screen
        name="Playground"
        component={PlaygroundScreen}
        options={{ title: 'Playground' }}
      />
      <Stack.Screen
        name="Concepts"
        component={ConceptsScreen}
        options={{ title: 'Conceitos' }}
      />
    </Stack.Navigator>
  );
}