/**
 * Home Screen
 * Main screen with Button and Toast demo
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../store/appStore';
import { getThemeStyles } from '../utils/theme';
import { rw, rh, rp } from '../utils/responsive';
import Button from '../components/Button';
import Toast, { ToastType } from '../components/Toast';
import Card, { CardSection, CardItem } from '../components/Card';

const HomeScreen: React.FC = () => {
  const theme = useTheme();
  const themeStyles = getThemeStyles(theme);
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    type: ToastType;
  } | null>(null);
  
  const showToast = (message: string, type: ToastType) => {
    setToast({
      visible: true,
      message,
      type,
    });
  };
  
  const hideToast = () => {
    setToast(null);
  };
  
  const handleButtonPress = (type: ToastType) => {
    const messages = {
      success: 'Operation completed successfully!',
      error: 'Something went wrong. Please try again.',
      warning: 'Please check your input and try again.',
      info: 'This is an informational message.',
    };
    
    showToast(messages[type], type);
  };
  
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
            Welcome to React Native
          </Text>
          <Text style={[styles.subtitle, { color: themeStyles.colors.secondaryLabel }]}>
            iOS-style components demo
          </Text>
        </View>
        
        {/* Button Demo Card */}
        <Card
          title="Button Components"
          subtitle="iOS-style buttons with different variants"
          variant="elevated"
        >
          <CardSection title="Primary Buttons">
            <View style={styles.buttonGroup}>
              <Button
                title="Success"
                onPress={() => handleButtonPress('success')}
                variant="primary"
                fullWidth
              />
              <Button
                title="Error"
                onPress={() => handleButtonPress('error')}
                variant="destructive"
                fullWidth
                style={styles.buttonSpacing}
              />
            </View>
          </CardSection>
          
          <CardSection title="Secondary Buttons">
            <View style={styles.buttonGroup}>
              <Button
                title="Secondary"
                onPress={() => handleButtonPress('info')}
                variant="secondary"
                fullWidth
              />
              <Button
                title="Tertiary"
                onPress={() => handleButtonPress('warning')}
                variant="tertiary"
                fullWidth
                style={styles.buttonSpacing}
              />
            </View>
          </CardSection>
          
          <CardSection title="Button Sizes">
            <View style={styles.buttonGroup}>
              <Button
                title="Small Button"
                onPress={() => handleButtonPress('info')}
                variant="primary"
                size="small"
                fullWidth
              />
              <Button
                title="Medium Button"
                onPress={() => handleButtonPress('info')}
                variant="primary"
                size="medium"
                fullWidth
                style={styles.buttonSpacing}
              />
              <Button
                title="Large Button"
                onPress={() => handleButtonPress('info')}
                variant="primary"
                size="large"
                fullWidth
                style={styles.buttonSpacing}
              />
            </View>
          </CardSection>
          
          <CardSection title="Button States">
            <View style={styles.buttonGroup}>
              <Button
                title="Disabled Button"
                onPress={() => {}}
                variant="primary"
                disabled
                fullWidth
              />
              <Button
                title="Loading Button"
                onPress={() => {}}
                variant="primary"
                loading
                fullWidth
                style={styles.buttonSpacing}
              />
            </View>
          </CardSection>
        </Card>
        
        {/* Card Demo */}
        <Card
          title="Card Components"
          subtitle="Different card variants and layouts"
          variant="outlined"
        >
          <CardItem
            leftContent={
              <View style={[styles.iconContainer, { backgroundColor: themeStyles.colors.systemBlue }]}>
                <Icon name="phone-portrait-outline" size={rw(5)} color="#FFFFFF" />
              </View>
            }
            rightContent={
              <Text style={[styles.rightText, { color: themeStyles.colors.secondaryLabel }]}>
                ›
              </Text>
            }
          >
            <Text style={[styles.itemTitle, { color: themeStyles.colors.label }]}>
              Card Item Example
            </Text>
            <Text style={[styles.itemSubtitle, { color: themeStyles.colors.secondaryLabel }]}>
              This is a card item with left and right content
            </Text>
          </CardItem>
          
          <CardItem
            leftContent={
              <View style={[styles.iconContainer, { backgroundColor: themeStyles.colors.systemGreen }]}>
                <Icon name="checkmark-outline" size={rw(5)} color="#FFFFFF" />
              </View>
            }
          >
            <Text style={[styles.itemTitle, { color: themeStyles.colors.label }]}>
              Another Card Item
            </Text>
            <Text style={[styles.itemSubtitle, { color: themeStyles.colors.secondaryLabel }]}>
              This item only has left content
            </Text>
          </CardItem>
        </Card>
        
        {/* Theme Info */}
        <Card variant="default">
          <Text style={[styles.infoTitle, { color: themeStyles.colors.label }]}>
            Current Theme
          </Text>
          <Text style={[styles.infoText, { color: themeStyles.colors.secondaryLabel }]}>
            Theme: {theme.charAt(0).toUpperCase() + theme.slice(1)}
          </Text>
          <Text style={[styles.infoText, { color: themeStyles.colors.secondaryLabel }]}>
            Platform: {Platform.OS === 'ios' ? 'iOS' : 'Android'}
          </Text>
        </Card>
      </ScrollView>
      
      {/* Toast */}
      <Toast
        message={toast?.message || ''}
        type={toast?.type || 'info'}
        visible={toast?.visible || false}
        onHide={hideToast}
      />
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
    marginBottom: rw(2),
    textAlign: 'center',
  },
  subtitle: {
    fontSize: rw(4),
    fontWeight: '400',
    textAlign: 'center',
  },
  buttonGroup: {
    marginBottom: rp(16),
  },
  buttonSpacing: {
    marginTop: rp(12),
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
  rightText: {
    fontSize: rw(4),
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
  infoTitle: {
    fontSize: rw(4.5),
    fontWeight: '600',
    marginBottom: rw(2),
  },
  infoText: {
    fontSize: rw(3.8),
    fontWeight: '400',
    marginBottom: rw(1),
  },
});

export default HomeScreen;
