/**
 * App Navigator with Bottom Tab Navigation
 * Follows iOS Human Interface Guidelines for tab bar design
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Platform, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import { useTheme } from '../store/appStore';
import { getThemeStyles } from '../utils/theme';
import { rh, rw, rp } from '../utils/responsive';

// Import screens (we'll create these next)
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';

export type RootTabParamList = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const AppNavigator: React.FC = () => {
  const theme = useTheme();
  const themeStyles = getThemeStyles(theme);
  
  const getTabBarStyle = () => ({
    backgroundColor: themeStyles.colors.systemBackground,
    borderTopColor: themeStyles.colors.separator,
    borderTopWidth: Platform.OS === 'ios' ? StyleSheet.hairlineWidth : 0,
    height: rh(10),
    paddingBottom: Platform.OS === 'ios' ? rh(2) : rh(1),
    paddingTop: rh(1),
    ...themeStyles.shadows.medium,
  });
  
  const getTabBarLabelStyle = (focused: boolean) => ({
    fontSize: rw(3.2),
    fontWeight: (focused ? '600' : '400') as '600' | '400',
    color: focused ? themeStyles.colors.systemBlue : themeStyles.colors.secondaryLabel,
    marginTop: rh(0.5),
  });
  
  const getTabBarIcon = (name: string, focused: boolean, size: number = rw(5)) => {
    return (
      <Icon
        name={name}
        size={size}
        color={focused ? themeStyles.colors.systemBlue : themeStyles.colors.secondaryLabel}
      />
    );
  };
  
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: getTabBarStyle(),
        tabBarActiveTintColor: themeStyles.colors.systemBlue,
        tabBarInactiveTintColor: themeStyles.colors.secondaryLabel,
        tabBarLabelStyle: {
          fontSize: rw(3.2),
          fontWeight: '500',
          marginTop: rh(0.5),
        },
        tabBarIconStyle: {
          marginTop: rh(0.5),
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) => getTabBarIcon('home-outline', focused),
          tabBarLabelStyle: getTabBarLabelStyle(false),
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            // Update label style when tab is focused
            navigation.setOptions({
              tabBarLabelStyle: getTabBarLabelStyle(true),
            });
          },
        })}
      />
      
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ focused }) => getTabBarIcon('person-outline', focused),
          tabBarLabelStyle: getTabBarLabelStyle(false),
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            navigation.setOptions({
              tabBarLabelStyle: getTabBarLabelStyle(true),
            });
          },
        })}
      />
      
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({ focused }) => getTabBarIcon('settings-outline', focused),
          tabBarLabelStyle: getTabBarLabelStyle(false),
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            navigation.setOptions({
              tabBarLabelStyle: getTabBarLabelStyle(true),
            });
          },
        })}
      />
    </Tab.Navigator>
  );
};

export default AppNavigator;
