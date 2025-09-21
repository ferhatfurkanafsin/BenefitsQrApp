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

const ManagerDashboard = () => {
  const {state} = useApp();
  const {teamData} = state;

  const totalUsage = teamData.reduce((sum, emp) => sum + emp.totalUsage, 0);
  const averageEfficiency = teamData.reduce((sum, emp) => sum + emp.efficiency, 0) / teamData.length;
  const activeToday = teamData.filter(emp => emp.lastActive === '2024-09-20').length;

  const handleExportReport = () => {
    Alert.alert('Export Report', 'Report would be generated and exported here');
  };

  const MetricCard = ({iconName, value, label, color = COLORS.primary}) => (
    <View style={styles.metricCard}>
      <View style={styles.metricHeader}>
        <Icon name={iconName} size={24} color={color} />
        <Text style={styles.metricValue}>{value}</Text>
      </View>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );

  const EmployeeItem = ({employee}) => (
    <View style={styles.employeeItem}>
      <View style={styles.employeeLeft}>
        <View style={styles.employeeAvatar}>
          <Text style={styles.employeeAvatarText}>
            {employee.name.split(' ').map(n => n[0]).join('')}
          </Text>
        </View>
        <View style={styles.employeeInfo}>
          <Text style={styles.employeeName}>{employee.name}</Text>
          <Text style={styles.employeeDepartment}>{employee.department}</Text>
        </View>
      </View>
      <View style={styles.employeeRight}>
        <Text style={styles.employeeUsage}>${employee.totalUsage}</Text>
        <View style={[
          styles.efficiencyBadge,
          {
            backgroundColor: employee.efficiency > 90 ? '#f0fdf4' : 
                           employee.efficiency > 80 ? '#fefce8' : '#fef2f2',
          }
        ]}>
          <Text style={[
            styles.efficiencyText,
            {
              color: employee.efficiency > 90 ? '#166534' : 
                     employee.efficiency > 80 ? '#a16207' : '#dc2626',
            }
          ]}>
            {employee.efficiency}% efficient
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Manager Dashboard"
        subtitle="Team Overview & Analytics"
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Team Overview</Text>
          <TouchableOpacity style={styles.exportButton} onPress={handleExportReport}>
            <Text style={styles.exportButtonText}>Export Report</Text>
          </TouchableOpacity>
        </View>

        {/* Metrics Grid */}
        <View style={styles.metricsGrid}>
          <MetricCard
            iconName="people-outline"
            value={teamData.length}
            label="Active Employees"
            color={COLORS.primary}
          />
          <MetricCard
            iconName="card-outline"
            value={`$${totalUsage}`}
            label="Total Usage"
            color={COLORS.success}
          />
          <MetricCard
            iconName="trending-up-outline"
            value={`${averageEfficiency.toFixed(0)}%`}
            label="Avg Efficiency"
            color={COLORS.secondary}
          />
          <MetricCard
            iconName="flash-outline"
            value={activeToday}
            label="Active Today"
            color={COLORS.warning}
          />
        </View>

        {/* Team List */}
        <View style={styles.teamSection}>
          <Text style={styles.teamTitle}>Team Members</Text>
          <View style={styles.teamList}>
            {teamData.map(employee => (
              <EmployeeItem key={employee.id} employee={employee} />
            ))}
          </View>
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
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.gray[800],
  },
  exportButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  exportButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  metricCard: {
    flex: 1,
    minWidth: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.gray[800],
  },
  metricLabel: {
    fontSize: 14,
    color: COLORS.gray[600],
  },
  teamSection: {
    marginBottom: 24,
  },
  teamTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.gray[800],
    marginBottom: 16,
  },
  teamList: {
    gap: 12,
  },
  employeeItem: {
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
  employeeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  employeeAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  employeeAvatarText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  employeeInfo: {
    flex: 1,
  },
  employeeName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.gray[800],
    marginBottom: 2,
  },
  employeeDepartment: {
    fontSize: 14,
    color: COLORS.gray[500],
  },
  employeeRight: {
    alignItems: 'flex-end',
  },
  employeeUsage: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray[800],
    marginBottom: 4,
  },
  efficiencyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  efficiencyText: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default ManagerDashboard;