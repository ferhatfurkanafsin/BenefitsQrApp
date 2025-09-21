import React from 'react';
import {View, ScrollView, StyleSheet} from 'react-native';
import Header from '../components/Header';
import StatsOverview from '../components/StatsOverview';
import BenefitsList from '../components/BenefitsList';
import {useApp} from '../context/AppContext';

const DashboardScreen = () => {
  const {state} = useApp();
  const {user, userRole} = state;

  return (
    <View style={styles.container}>
      <Header
        title={userRole === 'manager' ? 'Manager Dashboard' : 'Benefits Tracker'}
        subtitle={userRole === 'manager' ? 'Team Overview' : `Welcome back, ${user.name.split(' ')[0]}!`}
        showProgressBar={userRole === 'employee'}
      />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <StatsOverview />
        {userRole === 'employee' && <BenefitsList />}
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
});

export default DashboardScreen;
