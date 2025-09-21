import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {COLORS} from '../constants';

const ActivityItem = ({activity}) => (
  <View style={styles.container}>
    <View style={styles.content}>
      <View style={styles.header}>
        <Text style={styles.benefit}>{activity.benefit}</Text>
        <View style={[
          styles.statusBadge,
          {
            backgroundColor: activity.status === 'success' ? '#f0fdf4' : '#fef2f2',
          }
        ]}>
          <Text style={[
            styles.statusText,
            {
              color: activity.status === 'success' ? '#166534' : '#dc2626',
            }
          ]}>
            {activity.status === 'success' ? 'Success' : 'Failed'}
          </Text>
        </View>
      </View>
      
      <View style={styles.details}>
        <View style={styles.detailItem}>
          <Icon name="location-outline" size={12} color={COLORS.gray[500]} />
          <Text style={styles.detailText}>{activity.location}</Text>
        </View>
        <View style={styles.detailItem}>
          <Icon name="time-outline" size={12} color={COLORS.gray[500]} />
          <Text style={styles.detailText}>{activity.time}</Text>
        </View>
      </View>
    </View>
    
    <View style={styles.amountSection}>
      <Text style={[
        styles.amount,
        {color: activity.amount < 0 ? COLORS.error : COLORS.success}
      ]}>
        ${Math.abs(activity.amount)}
      </Text>
      <Text style={styles.date}>{activity.date}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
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
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  benefit: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.gray[800],
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  details: {
    flexDirection: 'row',
    gap: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: 14,
    color: COLORS.gray[500],
  },
  amountSection: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  date: {
    fontSize: 12,
    color: COLORS.gray[500],
  },
});

export default ActivityItem;
