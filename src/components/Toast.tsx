/**
 * iOS-style Toast Component
 * Displays temporary messages with iOS design patterns
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../store/appStore';
import { getThemeStyles } from '../utils/theme';
import { rw, rh, rp } from '../utils/responsive';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
  message: string;
  type?: ToastType;
  duration?: number;
  onHide?: () => void;
  visible: boolean;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  duration = 3000,
  onHide,
  visible,
}) => {
  const theme = useTheme();
  const themeStyles = getThemeStyles(theme);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-100)).current;
  
  useEffect(() => {
    if (visible) {
      // Show animation
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
      
      // Auto hide after duration
      const timer = setTimeout(() => {
        hideToast();
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [visible, duration]);
  
  const hideToast = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onHide?.();
    });
  };
  
  const getToastStyle = () => {
    const baseStyle = {
      backgroundColor: themeStyles.colors.systemBackground,
      borderLeftWidth: 4,
      borderLeftColor: getTypeColor(),
    };
    
    return baseStyle;
  };
  
  const getTypeColor = () => {
    switch (type) {
      case 'success':
        return themeStyles.colors.systemGreen;
      case 'error':
        return themeStyles.colors.systemRed;
      case 'warning':
        return themeStyles.colors.systemOrange;
      case 'info':
      default:
        return themeStyles.colors.systemBlue;
    }
  };
  
  const getIcon = () => {
    switch (type) {
      case 'success':
        return 'checkmark-circle-outline';
      case 'error':
        return 'close-circle-outline';
      case 'warning':
        return 'warning-outline';
      case 'info':
      default:
        return 'information-circle-outline';
    }
  };
  
  if (!visible) {
    return null;
  }
  
  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <View style={[styles.toast, getToastStyle()]}>
        <View style={styles.content}>
          <Icon name={getIcon()} size={rw(5)} color={getTypeColor()} style={styles.icon} />
          <Text style={[styles.message, { color: themeStyles.colors.label }]}>
            {message}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
};

// Toast Manager for global toast handling
interface ToastManagerProps {
  toast: {
    visible: boolean;
    message: string;
    type: ToastType;
  } | null;
  onHide: () => void;
}

export const ToastManager: React.FC<ToastManagerProps> = ({ toast, onHide }) => {
  if (!toast) return null;
  
  return (
    <Toast
      message={toast.message}
      type={toast.type}
      visible={toast.visible}
      onHide={onHide}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    left: rw(4),
    right: rw(4),
    zIndex: 1000,
  },
  toast: {
    borderRadius: rp(12),
    padding: rp(16),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: rw(3),
  },
  message: {
    flex: 1,
    fontSize: rw(3.8),
    fontWeight: '500',
    lineHeight: rw(5),
  },
});

export default Toast;
