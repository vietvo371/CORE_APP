/**
 * Profile Screen
 * User profile and information display
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../store/appStore';
import { getThemeStyles } from '../utils/theme';
import { rw, rh, rp } from '../utils/responsive';
import Card, { CardSection, CardItem } from '../components/Card';
import Button from '../components/Button';

const ProfileScreen: React.FC = () => {
  const theme = useTheme();
  const themeStyles = getThemeStyles(theme);
  
  // Mock user data
  const userData = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    joinDate: 'January 2024',
    status: 'Active',
  };
  
  const stats = [
    { label: 'Projects', value: '12' },
    { label: 'Tasks', value: '45' },
    { label: 'Completed', value: '38' },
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
            Profile
          </Text>
        </View>
        
        {/* Profile Card */}
        <Card variant="elevated">
          <View style={styles.profileSection}>
            {/* Avatar */}
            <View style={[styles.avatarContainer, { backgroundColor: themeStyles.colors.systemFill }]}>
              <Text style={styles.avatarText}>
                {userData.name.split(' ').map(n => n[0]).join('')}
              </Text>
            </View>
            
            {/* User Info */}
            <View style={styles.userInfo}>
              <Text style={[styles.userName, { color: themeStyles.colors.label }]}>
                {userData.name}
              </Text>
              <Text style={[styles.userEmail, { color: themeStyles.colors.secondaryLabel }]}>
                {userData.email}
              </Text>
              <View style={[styles.statusBadge, { backgroundColor: themeStyles.colors.systemGreen }]}>
                <Text style={styles.statusText}>
                  {userData.status}
                </Text>
              </View>
            </View>
          </View>
          
          {/* Edit Profile Button */}
          <Button
            title="Edit Profile"
            onPress={() => {}}
            variant="secondary"
            fullWidth
          />
        </Card>
        
        {/* Statistics Card */}
        <Card title="Statistics" variant="outlined">
          <View style={styles.statsContainer}>
            {stats.map((stat, index) => (
              <View key={index} style={styles.statItem}>
                <Text style={[styles.statValue, { color: themeStyles.colors.systemBlue }]}>
                  {stat.value}
                </Text>
                <Text style={[styles.statLabel, { color: themeStyles.colors.secondaryLabel }]}>
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>
        </Card>
        
        {/* Personal Information Card */}
        <Card title="Personal Information" variant="default">
          <CardItem
            leftContent={
              <View style={[styles.iconContainer, { backgroundColor: themeStyles.colors.systemBlue }]}>
                <Icon name="mail-outline" size={rw(5)} color="#FFFFFF" />
              </View>
            }
          >
            <Text style={[styles.itemTitle, { color: themeStyles.colors.label }]}>
              Email
            </Text>
            <Text style={[styles.itemValue, { color: themeStyles.colors.secondaryLabel }]}>
              {userData.email}
            </Text>
          </CardItem>
          
          <CardItem
            leftContent={
              <View style={[styles.iconContainer, { backgroundColor: themeStyles.colors.systemGreen }]}>
                <Icon name="call-outline" size={rw(5)} color="#FFFFFF" />
              </View>
            }
          >
            <Text style={[styles.itemTitle, { color: themeStyles.colors.label }]}>
              Phone
            </Text>
            <Text style={[styles.itemValue, { color: themeStyles.colors.secondaryLabel }]}>
              {userData.phone}
            </Text>
          </CardItem>
          
          <CardItem
            leftContent={
              <View style={[styles.iconContainer, { backgroundColor: themeStyles.colors.systemOrange }]}>
                <Icon name="location-outline" size={rw(5)} color="#FFFFFF" />
              </View>
            }
          >
            <Text style={[styles.itemTitle, { color: themeStyles.colors.label }]}>
              Location
            </Text>
            <Text style={[styles.itemValue, { color: themeStyles.colors.secondaryLabel }]}>
              {userData.location}
            </Text>
          </CardItem>
          
          <CardItem
            leftContent={
              <View style={[styles.iconContainer, { backgroundColor: themeStyles.colors.systemPurple }]}>
                <Icon name="calendar-outline" size={rw(5)} color="#FFFFFF" />
              </View>
            }
            showSeparator={false}
          >
            <Text style={[styles.itemTitle, { color: themeStyles.colors.label }]}>
              Member Since
            </Text>
            <Text style={[styles.itemValue, { color: themeStyles.colors.secondaryLabel }]}>
              {userData.joinDate}
            </Text>
          </CardItem>
        </Card>
        
        {/* Actions Card */}
        <Card title="Actions" variant="default">
          <Button
            title="Change Password"
            onPress={() => {}}
            variant="tertiary"
            fullWidth
            style={styles.actionButton}
          />
          <Button
            title="Privacy Settings"
            onPress={() => {}}
            variant="tertiary"
            fullWidth
            style={styles.actionButton}
          />
          <Button
            title="Export Data"
            onPress={() => {}}
            variant="secondary"
            fullWidth
            style={styles.actionButton}
          />
        </Card>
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
    textAlign: 'center',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: rp(20),
  },
  avatarContainer: {
    width: rw(20),
    height: rw(20),
    borderRadius: rw(10),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: rp(16),
  },
  avatarText: {
    fontSize: rw(6),
    fontWeight: '600',
    color: '#FFFFFF',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: rw(5),
    fontWeight: '600',
    marginBottom: rw(1),
  },
  userEmail: {
    fontSize: rw(4),
    fontWeight: '400',
    marginBottom: rw(2),
  },
  statusBadge: {
    paddingHorizontal: rp(8),
    paddingVertical: rp(4),
    borderRadius: rp(12),
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: rw(3.2),
    fontWeight: '500',
    color: '#FFFFFF',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: rp(8),
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: rw(6),
    fontWeight: '700',
    marginBottom: rw(1),
  },
  statLabel: {
    fontSize: rw(3.5),
    fontWeight: '400',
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
  itemTitle: {
    fontSize: rw(4),
    fontWeight: '600',
    marginBottom: rw(1),
  },
  itemValue: {
    fontSize: rw(3.5),
    fontWeight: '400',
  },
  actionButton: {
    marginBottom: rp(12),
  },
});

export default ProfileScreen;
