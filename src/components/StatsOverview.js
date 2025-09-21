import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {useApp} from '../context/AppContext';
import {COLORS} from '../constants';

const StatsOverview = () => {
  const {state} = useApp();
  const {benefits, userRole} = state;

  if (userRole === 'manager') {
    return null; // Manager has different stats in ManagerDashboard
  }

  const totalBalance = benefits.reduce((sum, benefit) => sum + benefit.balance, 0);
  const totalUsed = benefits.reduce((sum, benefit) => sum + benefit.used, 0);

  const StatCard = ({colors, iconName, label, value}) => (
    <LinearGradient colors={colors} style={styles.statCard}>
      <View style={styles.statHeader}>
        <Icon name={iconName} size={24} color="white" />
        <Icon name="trending-up-outline" size={20} color="rgba(255,255,255,0.8)" />
      </View>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </LinearGradient>
  );

  return (
    <View style={styles.container}>
      <View style={styles.statsGrid}>
        <StatCard
          colors={[COLORS.primary, '#8b5cf6']}
          iconName="wallet-outline"
          label="Total Balance"
          value={`$${totalBalance.toFixed(2)}`}
        />
        <StatCard
          colors={[COLORS.success, '#16a34a']}
          iconName="bar-chart-outline"
          label="Used This Month"
          value={`$${totalUsed.toFixed(2)}`}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statLabel: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    marginBottom: 4,
  },
  statValue: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default StatsOverview;
