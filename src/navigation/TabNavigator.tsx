import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import AppNavigator from './AppNavigator';
import AddScreen from '../screens/AddScreen';
import { TabParamList } from '../types';
import { colors } from '../theme';
import ProfileScreen from '../screens/ProfileScreen';
import BlogScreen from '../screens/BlogScreen';

const Tab = createBottomTabNavigator<TabParamList>();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: string;

          switch (route.name) {
            case 'HomeTab':
              iconName = focused ? 'home' : 'home-outline';
              break;

            case 'AddTab':
              iconName = focused ? 'add-circle' : 'add-circle-outline';
              break;

            case 'ProfileTab':
              iconName = focused ? 'person' : 'person-outline';
              break;

            case 'BlogTab':
              iconName = focused ? 'blog' : 'blog-outline';
              break;
            case 'TestTab':
              iconName = focused ? 'test' : 'blog-outline';
              break;

            default:
              iconName = 'ellipse';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={AppNavigator}
        options={{ title: 'Home' }}
      />
      <Tab.Screen
        name="AddTab"
        component={AddScreen}
        options={{ title: 'Add' }}
      />

      <Tab.Screen
        name="BlogTab"
        component={BlogScreen}
        options={{ title: 'Blog' }}
      />

      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}
