/**
 * iOS-style Card Component
 * Displays content in a card layout following iOS design patterns
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useTheme } from '../store/appStore';
import { getThemeStyles } from '../utils/theme';
import { rw, rh, rp } from '../utils/responsive';

export type CardVariant = 'default' | 'elevated' | 'outlined';

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  onPress?: () => void;
  style?: ViewStyle;
  title?: string;
  subtitle?: string;
  headerStyle?: ViewStyle;
  contentStyle?: ViewStyle;
  footer?: React.ReactNode;
  testID?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  onPress,
  style,
  title,
  subtitle,
  headerStyle,
  contentStyle,
  footer,
  testID,
}) => {
  const theme = useTheme();
  const themeStyles = getThemeStyles(theme);
  
  const getCardStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      backgroundColor: themeStyles.colors.systemBackground,
      borderRadius: themeStyles.borderRadius.md,
      overflow: 'hidden',
    };
    
    switch (variant) {
      case 'elevated':
        return {
          ...baseStyle,
          ...themeStyles.shadows.medium,
        };
      case 'outlined':
        return {
          ...baseStyle,
          borderWidth: 1,
          borderColor: themeStyles.colors.separator,
        };
      default:
        return {
          ...baseStyle,
          ...themeStyles.shadows.small,
        };
    }
  };
  
  const CardContent = () => (
    <View style={[getCardStyle(), style]} testID={testID}>
      {(title || subtitle) && (
        <View style={[styles.header, headerStyle]}>
          {title && (
            <Text style={[styles.title, { color: themeStyles.colors.label }]}>
              {title}
            </Text>
          )}
          {subtitle && (
            <Text style={[styles.subtitle, { color: themeStyles.colors.secondaryLabel }]}>
              {subtitle}
            </Text>
          )}
        </View>
      )}
      
      <View style={[styles.content, contentStyle]}>
        {children}
      </View>
      
      {footer && (
        <View style={styles.footer}>
          {footer}
        </View>
      )}
    </View>
  );
  
  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        testID={testID}
      >
        <CardContent />
      </TouchableOpacity>
    );
  }
  
  return <CardContent />;
};

// Card Section for grouped content
interface CardSectionProps {
  children: React.ReactNode;
  title?: string;
  style?: ViewStyle;
}

export const CardSection: React.FC<CardSectionProps> = ({
  children,
  title,
  style,
}) => {
  const theme = useTheme();
  const themeStyles = getThemeStyles(theme);
  
  return (
    <View style={[styles.section, style]}>
      {title && (
        <Text style={[styles.sectionTitle, { color: themeStyles.colors.label }]}>
          {title}
        </Text>
      )}
      {children}
    </View>
  );
};

// Card Item for list-like content
interface CardItemProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  leftContent?: React.ReactNode;
  rightContent?: React.ReactNode;
  showSeparator?: boolean;
}

export const CardItem: React.FC<CardItemProps> = ({
  children,
  onPress,
  style,
  leftContent,
  rightContent,
  showSeparator = true,
}) => {
  const theme = useTheme();
  const themeStyles = getThemeStyles(theme);
  
  const ItemContent = () => (
    <View style={[styles.item, style]}>
      {leftContent && (
        <View style={styles.leftContent}>
          {leftContent}
        </View>
      )}
      
      <View style={styles.itemMain}>
        {children}
      </View>
      
      {rightContent && (
        <View style={styles.rightContent}>
          {rightContent}
        </View>
      )}
      
      {showSeparator && (
        <View style={[styles.separator, { backgroundColor: themeStyles.colors.separator }]} />
      )}
    </View>
  );
  
  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.7}
        style={styles.itemTouchable}
      >
        <ItemContent />
      </TouchableOpacity>
    );
  }
  
  return <ItemContent />;
};

const styles = StyleSheet.create({
  header: {
    padding: rp(16),
    paddingBottom: rp(8),
  },
  title: {
    fontSize: rw(4.2),
    fontWeight: '600',
    lineHeight: rw(5.5),
  },
  subtitle: {
    fontSize: rw(3.5),
    fontWeight: '400',
    lineHeight: rw(4.5),
    marginTop: rw(1),
  },
  content: {
    padding: rp(16),
  },
  footer: {
    padding: rp(16),
    paddingTop: rp(8),
  },
  section: {
    marginBottom: rp(16),
  },
  sectionTitle: {
    fontSize: rw(3.8),
    fontWeight: '600',
    marginBottom: rp(8),
    paddingHorizontal: rp(16),
  },
  item: {
    position: 'relative',
  },
  itemTouchable: {
    backgroundColor: 'transparent',
  },
  itemMain: {
    flex: 1,
    padding: rp(16),
  },
  leftContent: {
    marginRight: rp(12),
  },
  rightContent: {
    marginLeft: rp(12),
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: rp(16),
    marginRight: rp(16),
  },
});

export default Card;
