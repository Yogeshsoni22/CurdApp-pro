import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import EditScreen from '../screens/EditScreen';
import { HomeStackParamList } from '../types';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'My Items' }} />
      <Stack.Screen name="Edit" component={EditScreen} options={{ title: 'Edit Item' }} />
    </Stack.Navigator>
  );
}
