/**
 * React Query Client Configuration
 * Handles data fetching, caching, and synchronization
 */

import { QueryClient } from '@tanstack/react-query';

// Create React Query client with iOS-optimized settings
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Cache data for 5 minutes
      staleTime: 5 * 60 * 1000,
      
      // Keep data in cache for 10 minutes
      gcTime: 10 * 60 * 1000,
      
      // Retry failed requests 3 times
      retry: 3,
      
      // Retry delay with exponential backoff
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      
      // Refetch on window focus (useful for iOS background/foreground)
      refetchOnWindowFocus: true,
      
      // Refetch on reconnect
      refetchOnReconnect: true,
      
      // Don't refetch on mount if data is fresh
      refetchOnMount: 'always',
    },
    mutations: {
      // Retry failed mutations once
      retry: 1,
      
      // Retry delay for mutations
      retryDelay: 1000,
    },
  },
});

// Query keys for consistent caching
export const queryKeys: {
  auth: {
    profile: readonly ['auth', 'profile'];
    permissions: readonly ['auth', 'permissions'];
  };
  users: {
    all: readonly ['users'];
    lists: () => readonly ['users', 'list'];
    list: (filters: Record<string, any>) => readonly ['users', 'list', { filters: Record<string, any> }];
    details: () => readonly ['users', 'detail'];
    detail: (id: string) => readonly ['users', 'detail', string];
  };
  posts: {
    all: readonly ['posts'];
    lists: () => readonly ['posts', 'list'];
    list: (filters: Record<string, any>) => readonly ['posts', 'list', { filters: Record<string, any> }];
    details: () => readonly ['posts', 'detail'];
    detail: (id: string) => readonly ['posts', 'detail', string];
  };
  settings: {
    all: readonly ['settings'];
    theme: readonly ['settings', 'theme'];
    language: readonly ['settings', 'language'];
    notifications: readonly ['settings', 'notifications'];
  };
} = {
  // Auth queries
  auth: {
    profile: ['auth', 'profile'] as const,
    permissions: ['auth', 'permissions'] as const,
  },
  
  // User queries
  users: {
    all: ['users'] as const,
    lists: () => [...queryKeys.users.all, 'list'] as const,
    list: (filters: Record<string, any>) => [...queryKeys.users.lists(), { filters }] as const,
    details: () => [...queryKeys.users.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.users.details(), id] as const,
  },
  
  // Posts queries
  posts: {
    all: ['posts'] as const,
    lists: () => [...queryKeys.posts.all, 'list'] as const,
    list: (filters: Record<string, any>) => [...queryKeys.posts.lists(), { filters }] as const,
    details: () => [...queryKeys.posts.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.posts.details(), id] as const,
  },
  
  // Settings queries
  settings: {
    all: ['settings'] as const,
    theme: ['settings', 'theme'] as const,
    language: ['settings', 'language'] as const,
    notifications: ['settings', 'notifications'] as const,
  },
} as const;

// Helper functions for common query operations
export const queryUtils = {
  // Invalidate all queries
  invalidateAll: () => {
    queryClient.invalidateQueries();
  },
  
  // Invalidate specific query key
  invalidateQueries: (queryKey: readonly unknown[]) => {
    queryClient.invalidateQueries({ queryKey });
  },
  
  // Remove specific query from cache
  removeQueries: (queryKey: readonly unknown[]) => {
    queryClient.removeQueries({ queryKey });
  },
  
  // Clear all cache
  clear: () => {
    queryClient.clear();
  },
  
  // Set query data
  setQueryData: <T>(queryKey: readonly unknown[], data: T) => {
    queryClient.setQueryData(queryKey, data);
  },
  
  // Get query data
  getQueryData: <T>(queryKey: readonly unknown[]): T | undefined => {
    return queryClient.getQueryData<T>(queryKey);
  },
};

export default queryClient;
