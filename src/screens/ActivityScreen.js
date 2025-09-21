import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Header from '../components/Header';
import ActivityItem from '../components/ActivityItem';
import {useApp} from '../context/AppContext';
import {COLORS} from '../constants';

const ActivityScreen = () => {
  const {state} = useApp();
  const {recentActivity} = state;

  return (
    <View style={styles.container}>
      <Header
        title="Recent Activity"
        subtitle="Track your benefit usage history"
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Transaction History</Text>
          <TouchableOpacity style={styles.viewAllButton}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.activityList}>
          {recentActivity.map(activity => (
            <ActivityItem key={activity.id} activity={activity} />
          ))}
        </View>

        <View style={styles.archiveContainer}>
          <Icon name="calendar-outline" size={24} color={COLORS.gray[400]} />
          <Text style={styles.archiveText}>
            Activity older than 30 days is archived
          </Text>
          <TouchableOpacity style={styles.archiveButton}>
            <Text style={styles.archiveButtonText}>View Archive</Text>
          </TouchableOpacity>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.gray[800],
  },
  viewAllButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  viewAllText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  activityList: {
    gap: 12,
  },
  archiveContainer: {
    backgroundColor: COLORS.gray[50],
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 24,
  },
  archiveText: {
    fontSize: 14,
    color: COLORS.gray[600],
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  archiveButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  archiveButtonText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ActivityScreen;
