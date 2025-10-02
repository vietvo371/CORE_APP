# Core React Native App

A modern React Native application built with TypeScript, following iOS Human Interface Guidelines and best practices.

## 🚀 Features

- **React Native 0.77.2** - Latest stable version with Xcode 16.3 + iOS 18.4 SDK support
- **TypeScript** - Full type safety throughout the application
- **iOS Design** - Follows Apple Human Interface Guidelines
- **State Management** - Zustand for lightweight, type-safe state management
- **Data Fetching** - React Query for server state management
- **Navigation** - React Navigation with bottom tab navigator
- **Storage** - AsyncStorage for persistent data
- **Responsive Design** - Responsive utilities for all screen sizes
- **Theme System** - Light/Dark theme support with iOS system colors

## 📱 Screenshots

The app includes three main screens:
- **Home** - Component demos and interactive examples
- **Profile** - User profile with statistics and information
- **Settings** - App preferences and configuration

## 🛠 Tech Stack

### Core
- React Native 0.77.2
- TypeScript 5.0.4
- Yarn package manager

### Navigation
- @react-navigation/native
- @react-navigation/bottom-tabs
- @react-navigation/stack
- react-native-safe-area-context
- react-native-screens
- react-native-gesture-handler

### State Management & Data
- Zustand (state management)
- @tanstack/react-query (server state)
- @react-native-async-storage/async-storage (storage)
- Axios (HTTP client)

### UI & Design
- react-native-vector-icons (icons)
- react-native-responsive-screen (responsive design)
- iOS Human Interface Guidelines compliant components

## 📁 Project Structure

```
src/
├── api/                    # API client and React Query setup
│   ├── client.ts          # Axios configuration
│   └── queryClient.ts     # React Query client
├── assets/                # Fonts, images, icons
├── components/            # Reusable UI components
│   ├── Button.tsx         # iOS-style button component
│   ├── Card.tsx           # Card layout component
│   └── Toast.tsx          # Toast notification component
├── hooks/                 # Custom React hooks
├── navigation/            # Navigation configuration
│   └── AppNavigator.tsx   # Bottom tab navigator
├── screens/               # App screens
│   ├── HomeScreen.tsx     # Main screen with demos
│   ├── ProfileScreen.tsx  # User profile screen
│   └── SettingsScreen.tsx # Settings and preferences
├── store/                 # Zustand store
│   └── appStore.ts        # Global app state
├── utils/                 # Utility functions
│   ├── responsive.ts      # Responsive design utilities
│   └── theme.ts           # Theme and styling utilities
└── App.tsx               # Main app component
```

## 🎨 Design System

### Colors
The app uses iOS system colors that automatically adapt to light/dark themes:
- System Blue (#007AFF)
- System Green (#34C759)
- System Red (#FF3B30)
- And more iOS system colors

### Typography
Follows iOS typography scale:
- Large Title (34pt)
- Title 1-3 (28pt, 22pt, 20pt)
- Headline (17pt, semibold)
- Body (17pt, regular)
- And more iOS text styles

### Components
All components follow iOS design patterns:
- **Button** - iOS-style buttons with proper touch feedback
- **Card** - Elevated cards with shadows and rounded corners
- **Toast** - iOS-style notifications
- **Navigation** - Bottom tab bar with iOS styling

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- Yarn
- Xcode 16.3+ (for iOS)
- iOS 15.1+ deployment target

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Core_RN
   ```

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Install iOS dependencies**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Run the app**

   For iOS:
   ```bash
   yarn ios
   ```

   For Android:
   ```bash
   yarn android
   ```

## 📱 iOS Configuration

- **Deployment Target**: iOS 15.1
- **Architecture**: arm64
- **Supported Orientations**: Portrait, Landscape Left, Landscape Right
- **Status Bar**: Dynamic based on theme

## 🔧 Development

### Adding New Screens
1. Create screen component in `src/screens/`
2. Add to navigation in `src/navigation/AppNavigator.tsx`
3. Update type definitions in `RootTabParamList`

### Adding New Components
1. Create component in `src/components/`
2. Follow iOS design guidelines
3. Use theme utilities for consistent styling
4. Add proper TypeScript types

### State Management
- Use Zustand store in `src/store/appStore.ts`
- Add new state slices as needed
- Use selectors for performance optimization

### API Integration
- Configure endpoints in `src/api/client.ts`
- Use React Query for data fetching
- Add proper error handling and loading states

## 🎯 Key Features

### Theme System
- Automatic light/dark theme switching
- iOS system colors
- Persistent theme preference

### Responsive Design
- Responsive utilities for all screen sizes
- iPhone SE to iPad Pro support
- Consistent spacing and typography

### Navigation
- Bottom tab navigation
- iOS-style tab bar
- Proper safe area handling

### Components
- **Button**: Multiple variants (primary, secondary, tertiary, destructive)
- **Card**: Different styles (default, elevated, outlined)
- **Toast**: iOS-style notifications with animations

## 📝 Scripts

```bash
# Start Metro bundler
yarn start

# Run iOS
yarn ios

# Run Android
yarn android

# Type checking
yarn tsc

# Linting
yarn lint

# Clean build
yarn clean
```

## 🤝 Contributing

1. Follow iOS Human Interface Guidelines
2. Use TypeScript for all new code
3. Maintain consistent code style
4. Add proper error handling
5. Test on both iOS and Android

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- React Native team for the amazing framework
- Apple for iOS Human Interface Guidelines
- React Navigation team for excellent navigation library
- Zustand team for lightweight state management
- React Query team for server state management