/**
 * Text-based Icons Component
 * Fallback icons using Unicode symbols when vector icons are not available
 */

import React from 'react';
import { Text, TextStyle } from 'react-native';
import { rw } from '../utils/responsive';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  style?: TextStyle;
}

// Unicode symbols for common icons
const iconMap: Record<string, string> = {
  // Navigation icons
  'home-outline': '🏠',
  'home': '🏠',
  'person-outline': '👤',
  'person': '👤',
  'settings-outline': '⚙️',
  'settings': '⚙️',
  
  // Common icons
  'checkmark': '✓',
  'close': '✕',
  'plus': '+',
  'minus': '-',
  'arrow-back': '←',
  'arrow-forward': '→',
  'arrow-up': '↑',
  'arrow-down': '↓',
  
  // Action icons
  'heart': '❤️',
  'star': '⭐',
  'bookmark': '🔖',
  'share': '📤',
  'download': '⬇️',
  'upload': '⬆️',
  
  // Communication icons
  'mail': '📧',
  'call': '📞',
  'message': '💬',
  'notifications': '🔔',
  
  // Media icons
  'play': '▶️',
  'pause': '⏸️',
  'stop': '⏹️',
  'camera': '📷',
  'image': '🖼️',
  
  // System icons
  'wifi': '📶',
  'bluetooth': '📶',
  'battery': '🔋',
  'lock': '🔒',
  'unlock': '🔓',
  
  // Social icons
  'facebook': '📘',
  'twitter': '🐦',
  'instagram': '📷',
  'linkedin': '💼',
  
  // Status icons
  'success': '✅',
  'error': '❌',
  'warning': '⚠️',
  'info': 'ℹ️',
};

export const Icon: React.FC<IconProps> = ({ 
  name, 
  size = 24, 
  color = '#000', 
  style 
}) => {
  const iconSymbol = iconMap[name] || '?';
  
  const iconStyle: TextStyle = {
    fontSize: rw((size / 375) * 100), // Convert to responsive size
    color,
    textAlign: 'center',
    ...style,
  };
  
  return (
    <Text style={iconStyle}>
      {iconSymbol}
    </Text>
  );
};

export default Icon;
