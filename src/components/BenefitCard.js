import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {COLORS} from '../constants';

const BenefitCard = ({benefit}) => {
  const usagePercentage = (benefit.used / benefit.monthlyLimit) * 100;
  
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.leftSection}>
          <View style={[styles.iconContainer, {backgroundColor: benefit.color}]}>
            <Text style={styles.icon}>{benefit.icon}</Text>
          </View>
          <View style={styles.info}>
            <Text style={styles.name}>{benefit.name}</Text>
            <Text style={styles.location}>{benefit.location}</Text>
          </View>
        </View>
        <View style={styles.rightSection}>
          <Text style={styles.balance}>${benefit.balance}</Text>
          <Text style={styles.balanceLabel}>Available</Text>
        </View>
      </View>
      
      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>Used this month</Text>
          <Text style={styles.progressValue}>
            ${benefit.used} / ${benefit.monthlyLimit}
          </Text>
        </View>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill,
              {
                width: `${Math.min(usagePercentage, 100)}%`,
                backgroundColor: benefit.color,
              }
            ]}
          />
        </View>
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.lastUsed}>Last used: {benefit.lastUsed}</Text>
        <View style={[
          styles.usageBadge,
          {
            backgroundColor: usagePercentage > 80 ? '#fef2f2' : '#f0fdf4',
          }
        ]}>
          <Text style={[
            styles.usageText,
            {
              color: usagePercentage > 80 ? '#dc2626' : '#166534',
            }
          ]}>
            {usagePercentage.toFixed(0)}% used
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 18,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.gray[800],
    marginBottom: 2,
  },
  location: {
    fontSize: 14,
    color: COLORS.gray[500],
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  balance: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray[800],
    marginBottom: 2,
  },
  balanceLabel: {
    fontSize: 12,
    color: COLORS.gray[500],
  },
  progressSection: {
    marginBottom: 12,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: COLORS.gray[600],
  },
  progressValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.gray[800],
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.gray[200],
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastUsed: {
    fontSize: 12,
    color: COLORS.gray[500],
  },
  usageBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  usageText: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default BenefitCard;
