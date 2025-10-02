/**
 * Hybrid Icon Component
 * Uses vector icons with text fallback for better compatibility
 */

import React from 'react';
import { Text, TextStyle } from 'react-native';
import { rw } from '../utils/responsive';

interface HybridIconProps {
  name: string;
  size?: number;
  color?: string;
  style?: TextStyle;
}

// Fallback text icons mapping
const fallbackIcons: Record<string, string> = {
  // Navigation icons
  'home-outline': '🏠',
  'home': '🏠',
  'person-outline': '👤',
  'person': '👤',
  'settings-outline': '⚙️',
  'settings': '⚙️',
  
  // Common icons
  'checkmark-outline': '✓',
  'checkmark': '✓',
  'close-outline': '✕',
  'close': '✕',
  'phone-portrait-outline': '📱',
  'mail-outline': '📧',
  'call-outline': '📞',
  'location-outline': '📍',
  'calendar-outline': '📅',
  
  // Settings icons
  'moon-outline': '🌙',
  'notifications-outline': '🔔',
  'shield-checkmark-outline': '🛡️',
  'document-text-outline': '📄',
  'key-outline': '🔑',
  'chatbubble-outline': '💬',
  'star-outline': '⭐',
  'create-outline': '✏️',
  'information-circle-outline': 'ℹ️',
  
  // Toast icons
  'checkmark-circle-outline': '✅',
  'close-circle-outline': '❌',
  'warning-outline': '⚠️',
};

export const HybridIcon: React.FC<HybridIconProps> = ({ 
  name, 
  size = 24, 
  color = '#000', 
  style 
}) => {
  const fallbackIcon = fallbackIcons[name] || '?';
  
  const iconStyle: TextStyle = {
    fontSize: rw((size / 375) * 100), // Convert to responsive size
    color,
    textAlign: 'center',
    ...style,
  };
  
  return (
    <Text style={iconStyle}>
      {fallbackIcon}
    </Text>
  );
};

export default HybridIcon;
