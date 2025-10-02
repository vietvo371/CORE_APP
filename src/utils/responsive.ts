/**
 * Responsive utilities using react-native-responsive-screen
 * Provides consistent sizing across different screen sizes
 */

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
  widthPercentageToDP,
  heightPercentageToDP,
} from 'react-native-responsive-screen';

// Screen dimensions for reference
export const screenWidth = widthPercentageToDP('100%');
export const screenHeight = heightPercentageToDP('100%');

/**
 * Responsive width - percentage of screen width
 * @param percentage - percentage of screen width (0-100)
 * @returns responsive width value
 */
export const rw = (percentage: number): number => {
  return wp(percentage);
};

/**
 * Responsive height - percentage of screen height
 * @param percentage - percentage of screen height (0-100)
 * @returns responsive height value
 */
export const rh = (percentage: number): number => {
  return hp(percentage);
};

/**
 * Responsive font size based on screen width
 * @param fontSize - base font size
 * @returns responsive font size
 */
export const rf = (fontSize: number): number => {
  return wp((fontSize / 375) * 100); // Base on iPhone 12/13/14 width (375)
};

/**
 * Responsive padding/margin based on screen width
 * @param size - base size
 * @returns responsive size
 */
export const rp = (size: number): number => {
  return wp((size / 375) * 100);
};

/**
 * Common responsive breakpoints
 */
export const breakpoints = {
  // iPhone SE (320px)
  small: 320,
  // iPhone 12/13/14 (375px)
  medium: 375,
  // iPhone 12/13/14 Pro Max (428px)
  large: 428,
  // iPad (768px)
  tablet: 768,
};

/**
 * Check if current screen size matches breakpoint
 * @param breakpoint - breakpoint to check
 * @returns boolean
 */
export const isScreenSize = (breakpoint: keyof typeof breakpoints): boolean => {
  const screenSize = screenWidth;
  return screenSize <= breakpoints[breakpoint];
};

/**
 * Responsive values based on screen size
 * @param values - object with responsive values
 * @returns appropriate value for current screen size
 */
export const responsiveValue = <T>(values: {
  small?: T;
  medium?: T;
  large?: T;
  tablet?: T;
}): T => {
  const screenSize = screenWidth;
  
  if (screenSize >= breakpoints.tablet && values.tablet) {
    return values.tablet; 
  } else if (screenSize >= breakpoints.large && values.large) {
    return values.large;
  } else if (screenSize >= breakpoints.medium && values.medium) {
    return values.medium;
  } else if (values.small) {
    return values.small;
  }
  
  // Fallback to the first available value
  return Object.values(values)[0] as T;
};

/**
 * Common responsive dimensions
 */
export const dimensions = {
  // Safe area padding
  safeAreaTop: rh(5),
  safeAreaBottom: rh(2),
  
  // Header height
  headerHeight: rh(8),
  
  // Tab bar height
  tabBarHeight: rh(10),
  
  // Button heights
  buttonHeight: rh(6),
  smallButtonHeight: rh(4.5),
  largeButtonHeight: rh(7),
  
  // Input heights
  inputHeight: rh(5.5),
  
  // Card dimensions
  cardPadding: rp(16),
  cardBorderRadius: rp(12),
  
  // List item height
  listItemHeight: rh(6),
  
  // Icon sizes
  iconSmall: rp(16),
  iconMedium: rp(24),
  iconLarge: rp(32),
  
  // Avatar sizes
  avatarSmall: rp(32),
  avatarMedium: rp(48),
  avatarLarge: rp(64),
};

/**
 * Responsive spacing
 */
export const spacing = {
  xs: rp(4),
  sm: rp(8),
  md: rp(16),
  lg: rp(24),
  xl: rp(32),
  xxl: rp(48),
  xxxl: rp(64),
};

/**
 * Responsive font sizes
 */
export const fontSize = {
  xs: rf(10),
  sm: rf(12),
  md: rf(14),
  lg: rf(16),
  xl: rf(18),
  xxl: rf(20),
  xxxl: rf(24),
  title: rf(28),
  largeTitle: rf(34),
};
