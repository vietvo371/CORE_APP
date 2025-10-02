/**
 * Zustand Store for App State Management
 * Handles global app state including theme, user preferences, etc.
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Theme } from '../utils/theme';

interface AppState {
  // Theme state
  theme: Theme;
  isSystemTheme: boolean;
  
  // App state
  isLoading: boolean;
  isFirstLaunch: boolean;
  
  // User preferences
  language: string;
  notifications: boolean;
  
  // Actions
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setSystemTheme: (enabled: boolean) => void;
  setLoading: (loading: boolean) => void;
  setFirstLaunch: (isFirst: boolean) => void;
  setLanguage: (language: string) => void;
  setNotifications: (enabled: boolean) => void;
  resetApp: () => void;
}

const initialState = {
  theme: 'light' as Theme,
  isSystemTheme: true,
  isLoading: false,
  isFirstLaunch: true,
  language: 'en',
  notifications: true,
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      // Theme actions
      setTheme: (theme: Theme) => {
        set({ theme, isSystemTheme: false });
      },
      
      toggleTheme: () => {
        const currentTheme = get().theme;
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        set({ theme: newTheme, isSystemTheme: false });
      },
      
      setSystemTheme: (enabled: boolean) => {
        set({ isSystemTheme: enabled });
        // If enabling system theme, we might want to detect system theme here
        // For now, we'll keep the current theme
      },
      
      // App state actions
      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
      
      setFirstLaunch: (isFirst: boolean) => {
        set({ isFirstLaunch: isFirst });
      },
      
      // User preferences actions
      setLanguage: (language: string) => {
        set({ language });
      },
      
      setNotifications: (enabled: boolean) => {
        set({ notifications: enabled });
      },
      
      // Reset app to initial state
      resetApp: () => {
        set(initialState);
      },
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // Only persist certain fields
      partialize: (state) => ({
        theme: state.theme,
        isSystemTheme: state.isSystemTheme,
        isFirstLaunch: state.isFirstLaunch,
        language: state.language,
        notifications: state.notifications,
      }),
    }
  )
);

// Selectors for better performance
export const useTheme = () => useAppStore((state) => state.theme);
export const useIsSystemTheme = () => useAppStore((state) => state.isSystemTheme);
export const useIsLoading = () => useAppStore((state) => state.isLoading);
export const useIsFirstLaunch = () => useAppStore((state) => state.isFirstLaunch);
export const useLanguage = () => useAppStore((state) => state.language);
export const useNotifications = () => useAppStore((state) => state.notifications);

// Action selectors - use individual selectors to avoid infinite loops
export const useSetTheme = () => useAppStore((state) => state.setTheme);
export const useToggleTheme = () => useAppStore((state) => state.toggleTheme);
export const useSetSystemTheme = () => useAppStore((state) => state.setSystemTheme);

export const useSetLoading = () => useAppStore((state) => state.setLoading);
export const useSetFirstLaunch = () => useAppStore((state) => state.setFirstLaunch);
export const useResetApp = () => useAppStore((state) => state.resetApp);

export const useSetLanguage = () => useAppStore((state) => state.setLanguage);
export const useSetNotifications = () => useAppStore((state) => state.setNotifications);
