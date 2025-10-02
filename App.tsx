/**
 * Core React Native App
 * iOS-style React Native app with TypeScript, Zustand, React Query, and Navigation
 *
 * @format
 */

import React from 'react';
import { StatusBar, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Store and navigation
import { useTheme } from './src/store/appStore';
import { queryClient } from './src/api/queryClient';
import AppNavigator from './src/navigation/AppNavigator';

// Utils
import { getThemeStyles } from './src/utils/theme';

function App(): React.JSX.Element {
  const theme = useTheme();
  const themeStyles = getThemeStyles(theme);
  
  const statusBarStyle = theme === 'dark' ? 'light-content' : 'dark-content';
  const statusBarBackgroundColor = themeStyles.colors.systemBackground;
  
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <NavigationContainer>
            <StatusBar
              barStyle={statusBarStyle}
              backgroundColor={statusBarBackgroundColor}
              translucent={Platform.OS === 'android'}
            />
            <AppNavigator />
          </NavigationContainer>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
