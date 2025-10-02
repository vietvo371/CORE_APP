/**
 * iOS-style Button Component
 * Follows Apple Human Interface Guidelines for button design
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useTheme } from '../store/appStore';
import { getThemeStyles } from '../utils/theme';
import { rw, rh, rp } from '../utils/responsive';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'destructive';
export type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  testID?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
  textStyle,
  testID,
}) => {
  const theme = useTheme();
  const themeStyles = getThemeStyles(theme);
  
  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: themeStyles.borderRadius.md,
      ...themeStyles.shadows.small,
    };
    
    // Size styles
    switch (size) {
      case 'small':
        baseStyle.paddingHorizontal = rp(16);
        baseStyle.paddingVertical = rp(8);
        baseStyle.minHeight = rh(4);
        break;
      case 'large':
        baseStyle.paddingHorizontal = rp(24);
        baseStyle.paddingVertical = rp(16);
        baseStyle.minHeight = rh(7);
        break;
      default: // medium
        baseStyle.paddingHorizontal = rp(20);
        baseStyle.paddingVertical = rp(12);
        baseStyle.minHeight = rh(5.5);
        break;
    }
    
    // Variant styles
    switch (variant) {
      case 'primary':
        baseStyle.backgroundColor = themeStyles.colors.systemBlue;
        break;
      case 'secondary':
        baseStyle.backgroundColor = themeStyles.colors.systemFill;
        break;
      case 'tertiary':
        baseStyle.backgroundColor = 'transparent';
        baseStyle.borderWidth = 1;
        baseStyle.borderColor = themeStyles.colors.separator;
        break;
      case 'destructive':
        baseStyle.backgroundColor = themeStyles.colors.systemRed;
        break;
    }
    
    // Disabled state
    if (disabled || loading) {
      baseStyle.opacity = 0.6;
    }
    
    // Full width
    if (fullWidth) {
      baseStyle.width = '100%';
    }
    
    return baseStyle;
  };
  
  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontWeight: '600',
      textAlign: 'center',
    };
    
    // Size styles
    switch (size) {
      case 'small':
        baseStyle.fontSize = rw(3.5);
        break;
      case 'large':
        baseStyle.fontSize = rw(4.5);
        break;
      default: // medium
        baseStyle.fontSize = rw(4);
        break;
    }
    
    // Variant styles
    switch (variant) {
      case 'primary':
      case 'destructive':
        baseStyle.color = '#FFFFFF';
        break;
      case 'secondary':
        baseStyle.color = themeStyles.colors.label;
        break;
      case 'tertiary':
        baseStyle.color = themeStyles.colors.systemBlue;
        break;
    }
    
    return baseStyle;
  };
  
  return (
    <TouchableOpacity
      style={[getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      testID={testID}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' || variant === 'destructive' ? '#FFFFFF' : themeStyles.colors.systemBlue}
        />
      ) : (
        <Text style={[getTextStyle(), textStyle]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    // Base container styles are handled in getButtonStyle
  },
});

export default Button;
