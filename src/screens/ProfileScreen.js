import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Header from '../components/Header';
import {useApp} from '../context/AppContext';
import {COLORS} from '../constants';

const ProfileScreen = () => {
  const {state, dispatch} = useApp();
  const {user, userRole, benefits, notifications} = state;

  const unreadNotifications = notifications.filter(n => 
    n.time === 'Now' || n.time.includes('hours')
  ).length;

  const handleRoleSwitch = () => {
    const newRole = userRole === 'employee' ? 'manager' : 'employee';
    dispatch({type: 'SET_USER_ROLE', payload: newRole});
    Alert.alert(
      'Role Switched', 
      `Switched to ${newRole} view`,
      [{text: 'OK'}]
    );
  };

  const ProfileItem = ({iconName, label, rightElement, onPress}) => (
    <TouchableOpacity style={styles.profileItem} onPress={onPress}>
      <View style={styles.profileItemLeft}>
        <Icon name={iconName} size={20} color={COLORS.gray[600]} />
        <Text style={styles.profileItemLabel}>{label}</Text>
      </View>
      {rightElement}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Profile"
        subtitle="Manage your account and settings"
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Demo Role Switcher */}
        <View style={styles.demoContainer}>
          <View style={styles.demoHeader}>
            <Text style={styles.demoLabel}>Demo Mode:</Text>
            <TouchableOpacity style={styles.switchButton} onPress={handleRoleSwitch}>
              <Text style={styles.switchButtonText}>
                Switch to {userRole === 'employee' ? 'Manager' : 'Employee'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user.name.split(' ').map(n => n[0]).join('')}
            </Text>
          </View>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userRole}>{user.role}</Text>
          <Text style={styles.userCompany}>{user.company}</Text>
        </View>

        {/* User Info */}
        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Employee ID</Text>
            <Text style={styles.infoValue}>{user.employeeId}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Department</Text>
            <Text style={styles.infoValue}>{user.department}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Join Date</Text>
            <Text style={styles.infoValue}>{user.joinDate}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Benefits Active</Text>
            <Text style={styles.infoBenefits}>{benefits.length} Benefits</Text>
          </View>
        </View>

        {/* Settings */}
        <View style={styles.settingsContainer}>
          <ProfileItem
            iconName="notifications-outline"
            label="Notification Settings"
            rightElement={
              unreadNotifications > 0 ? (
                <View style={styles.notificationBadge}>
                  <Text style={styles.notificationBadgeText}>
                    {unreadNotifications}
                  </Text>
                </View>
              ) : (
                <Icon name="chevron-forward" size={20} color={COLORS.gray[400]} />
              )
            }
            onPress={() => Alert.alert('Settings', 'Notification settings would open here')}
          />
          
          <ProfileItem
            iconName="settings-outline"
            label="Privacy Settings"
            rightElement={<Icon name="chevron-forward" size={20} color={COLORS.gray[400]} />}
            onPress={() => Alert.alert('Settings', 'Privacy settings would open here')}
          />
          
          <ProfileItem
            iconName="shield-checkmark-outline"
            label="Security"
            rightElement={<Icon name="chevron-forward" size={20} color={COLORS.gray[400]} />}
            onPress={() => Alert.alert('Settings', 'Security settings would open here')}
          />
          
          <ProfileItem
            iconName="help-circle-outline"
            label="Help & Support"
            rightElement={<Icon name="chevron-forward" size={20} color={COLORS.gray[400]} />}
            onPress={() => Alert.alert('Help', 'Support center would open here')}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  demoContainer: {
    backgroundColor: COLORS.gray[100],
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  demoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  demoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.gray[700],
  },
  switchButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  switchButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.gray[800],
    marginBottom: 4,
  },
  userRole: {
    fontSize: 16,
    color: COLORS.gray[600],
    marginBottom: 4,
  },
  userCompany: {
    fontSize: 14,
    color: COLORS.gray[500],
  },
  infoContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[100],
  },
  infoLabel: {
    fontSize: 14,
    color: COLORS.gray[600],
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.gray[800],
  },
  infoBenefits: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.success,
  },
  settingsContainer: {
    gap: 12,
    marginBottom: 24,
  },
  profileItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  profileItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileItemLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.gray[800],
    marginLeft: 12,
  },
  notificationBadge: {
    backgroundColor: COLORS.error,
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  notificationBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default ProfileScreen;