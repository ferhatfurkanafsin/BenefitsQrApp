import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import {useApp} from '../context/AppContext';
import {COLORS} from '../constants';

const Header = ({title, subtitle, showProgressBar = false}) => {
  const {state, dispatch} = useApp();
  const {benefits, userRole, notifications} = state;

  const totalBalance = benefits.reduce((sum, benefit) => sum + benefit.balance, 0);
  const totalUsed = benefits.reduce((sum, benefit) => sum + benefit.used, 0);
  const totalLimit = benefits.reduce((sum, benefit) => sum + benefit.monthlyLimit, 0);
  const unreadNotifications = notifications.filter(n => 
    n.time === 'Now' || n.time.includes('hours')
  ).length;

  return (
    <LinearGradient
      colors={['#6366f1', '#8b5cf6']}
      style={styles.container}>
      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>
          <View style={styles.iconContainer}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => {/* Navigate to notifications */}}>
              <Icon name="notifications-outline" size={20} color="white" />
              {unreadNotifications > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{unreadNotifications}</Text>
                </View>
              )}
            </TouchableOpacity>
            <View style={styles.iconButton}>
              <Icon 
                name={userRole === 'manager' ? 'business-outline' : 'gift-outline'} 
                size={20} 
                color="white" 
              />
            </View>
          </View>
        </View>

        {showProgressBar && userRole === 'employee' && (
          <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressText}>Monthly Budget Used</Text>
              <Text style={styles.progressPercentage}>
                {((totalUsed / totalLimit) * 100).toFixed(1)}%
              </Text>
            </View>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill,
                  {width: `${Math.min((totalUsed / totalLimit) * 100, 100)}%`}
                ]}
              />
            </View>
          </View>
        )}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: Platform.OS === 'ios' ? StatusBar.currentHeight || 44 : 25,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  content: {
    marginTop: Platform.OS === 'ios' ? 10 : 5,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: COLORS.error,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  progressContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressText: {
    color: 'white',
    fontSize: 14,
  },
  progressPercentage: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: 'white',
    borderRadius: 4,
  },
});

export default Header;