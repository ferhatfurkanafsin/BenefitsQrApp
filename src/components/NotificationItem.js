import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {COLORS} from '../constants';

const NotificationItem = ({notification}) => (
  <View style={styles.container}>
    <View style={[
      styles.indicator,
      {
        backgroundColor: notification.type === 'success' ? COLORS.success :
                        notification.type === 'warning' ? COLORS.warning :
                        COLORS.primary,
      }
    ]} />
    <View style={styles.content}>
      <Text style={styles.title}>{notification.title}</Text>
      <Text style={styles.message}>{notification.message}</Text>
      <Text style={styles.time}>{notification.time}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 8,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.gray[800],
    marginBottom: 4,
  },
  message: {
    fontSize: 14,
    color: COLORS.gray[600],
    marginBottom: 8,
  },
  time: {
    fontSize: 12,
    color: COLORS.gray[400],
  },
});

export default NotificationItem;
