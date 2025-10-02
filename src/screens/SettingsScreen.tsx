/**
 * Settings Screen
 * App settings and preferences
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme, useToggleTheme, useSetSystemTheme, useSetNotifications } from '../store/appStore';
import { getThemeStyles } from '../utils/theme';
import { rw, rh, rp } from '../utils/responsive';
import Card, { CardSection, CardItem } from '../components/Card';
import Button from '../components/Button';

const SettingsScreen: React.FC = () => {
  const theme = useTheme();
  const toggleTheme = useToggleTheme();
  const setSystemTheme = useSetSystemTheme();
  const setNotifications = useSetNotifications();
  const themeStyles = getThemeStyles(theme);
  
  const handleThemeToggle = () => {
    toggleTheme();
  };
  
  const handleNotificationsToggle = (value: boolean) => {
    setNotifications(value);
  };
  
  const settingsGroups = [
    {
      title: 'Appearance',
      items: [
        {
          icon: 'moon-outline',
          title: 'Dark Mode',
          subtitle: 'Use dark theme',
          type: 'switch' as const,
          value: theme === 'dark',
          onPress: handleThemeToggle,
        },
        {
          icon: 'phone-portrait-outline',
          title: 'System Theme',
          subtitle: 'Follow system appearance',
          type: 'switch' as const,
          value: true, // This would come from store
          onPress: (value: boolean) => setSystemTheme(value),
        },
      ],
    },
    {
      title: 'Notifications',
      items: [
        {
          icon: 'notifications-outline',
          title: 'Push Notifications',
          subtitle: 'Receive push notifications',
          type: 'switch' as const,
          value: true, // This would come from store
          onPress: handleNotificationsToggle,
        },
        {
          icon: 'mail-outline',
          title: 'Email Notifications',
          subtitle: 'Receive email updates',
          type: 'switch' as const,
          value: false,
          onPress: (value: boolean) => {},
        },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        {
          icon: 'shield-checkmark-outline',
          title: 'Privacy Policy',
          subtitle: 'View our privacy policy',
          type: 'navigation' as const,
          onPress: () => {},
        },
        {
          icon: 'document-text-outline',
          title: 'Terms of Service',
          subtitle: 'View terms and conditions',
          type: 'navigation' as const,
          onPress: () => {},
        },
        {
          icon: 'key-outline',
          title: 'Change Password',
          subtitle: 'Update your password',
          type: 'navigation' as const,
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: 'chatbubble-outline',
          title: 'Contact Support',
          subtitle: 'Get help from our team',
          type: 'navigation' as const,
          onPress: () => {},
        },
        {
          icon: 'star-outline',
          title: 'Rate App',
          subtitle: 'Rate us on the App Store',
          type: 'navigation' as const,
          onPress: () => {},
        },
        {
          icon: 'create-outline',
          title: 'Send Feedback',
          subtitle: 'Help us improve the app',
          type: 'navigation' as const,
          onPress: () => {},
        },
      ],
    },
  ];
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeStyles.colors.groupedBackground }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: themeStyles.colors.label }]}>
            Settings
          </Text>
          <Text style={[styles.subtitle, { color: themeStyles.colors.secondaryLabel }]}>
            Customize your app experience
          </Text>
        </View>
        
        {/* Settings Groups */}
        {settingsGroups.map((group, groupIndex) => (
          <Card
            key={groupIndex}
            title={group.title}
            variant={groupIndex === 0 ? 'elevated' : 'default'}
          >
            {group.items.map((item, itemIndex) => (
              <CardItem
                key={itemIndex}
                leftContent={
                  <View style={[styles.iconContainer, { backgroundColor: themeStyles.colors.systemFill }]}>
                    <Icon name={item.icon} size={rw(5)} color={themeStyles.colors.label} />
                  </View>
                }
                rightContent={
                  item.type === 'switch' ? (
                    <Switch
                      value={item.value}
                      onValueChange={item.onPress}
                      trackColor={{
                        false: themeStyles.colors.systemFill,
                        true: themeStyles.colors.systemBlue,
                      }}
                      thumbColor={themeStyles.colors.systemBackground}
                      ios_backgroundColor={themeStyles.colors.systemFill}
                    />
                  ) : (
                    <Text style={[styles.chevron, { color: themeStyles.colors.tertiaryLabel }]}>
                      ›
                    </Text>
                  )
                }
                onPress={item.type === 'navigation' ? item.onPress : undefined}
                showSeparator={itemIndex < group.items.length - 1}
              >
                <Text style={[styles.itemTitle, { color: themeStyles.colors.label }]}>
                  {item.title}
                </Text>
                <Text style={[styles.itemSubtitle, { color: themeStyles.colors.secondaryLabel }]}>
                  {item.subtitle}
                </Text>
              </CardItem>
            ))}
          </Card>
        ))}
        
        {/* App Info Card */}
        <Card title="About" variant="default">
          <CardItem
            leftContent={
              <View style={[styles.iconContainer, { backgroundColor: themeStyles.colors.systemBlue }]}>
                <Icon name="information-circle-outline" size={rw(5)} color="#FFFFFF" />
              </View>
            }
            showSeparator={false}
          >
            <Text style={[styles.itemTitle, { color: themeStyles.colors.label }]}>
              App Version
            </Text>
            <Text style={[styles.itemValue, { color: themeStyles.colors.secondaryLabel }]}>
              1.0.0
            </Text>
          </CardItem>
        </Card>
        
        {/* Danger Zone */}
        <Card title="Danger Zone" variant="outlined">
          <Button
            title="Reset App Settings"
            onPress={() => {}}
            variant="secondary"
            fullWidth
            style={styles.dangerButton}
          />
          <Button
            title="Sign Out"
            onPress={() => {}}
            variant="destructive"
            fullWidth
          />
        </Card>
        
        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: themeStyles.colors.tertiaryLabel }]}>
            Made with ❤️ for iOS
          </Text>
          <Text style={[styles.footerText, { color: themeStyles.colors.tertiaryLabel }]}>
            React Native 0.77.2
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: rp(16),
    paddingBottom: rp(100), // Extra padding for tab bar
  },
  header: {
    marginBottom: rp(24),
    alignItems: 'center',
  },
  title: {
    fontSize: rw(6),
    fontWeight: '700',
    marginBottom: rw(1),
    textAlign: 'center',
  },
  subtitle: {
    fontSize: rw(4),
    fontWeight: '400',
    textAlign: 'center',
  },
  iconContainer: {
    width: rw(10),
    height: rw(10),
    borderRadius: rw(5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: rw(5),
  },
  chevron: {
    fontSize: rw(6),
    fontWeight: '400',
  },
  itemTitle: {
    fontSize: rw(4),
    fontWeight: '600',
    marginBottom: rw(1),
  },
  itemSubtitle: {
    fontSize: rw(3.5),
    fontWeight: '400',
  },
  itemValue: {
    fontSize: rw(3.5),
    fontWeight: '400',
  },
  dangerButton: {
    marginBottom: rp(12),
  },
  footer: {
    alignItems: 'center',
    marginTop: rp(24),
    marginBottom: rp(16),
  },
  footerText: {
    fontSize: rw(3.5),
    fontWeight: '400',
    marginBottom: rw(1),
    textAlign: 'center',
  },
});

export default SettingsScreen;
