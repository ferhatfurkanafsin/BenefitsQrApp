import React from 'react';
import {View, Text, StyleSheet, FlatList} from 'react-native';
import BenefitCard from './BenefitCard';
import {useApp} from '../context/AppContext';
import {COLORS} from '../constants';

const BenefitsList = () => {
  const {state} = useApp();
  const {benefits} = state;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Benefits</Text>
      <FlatList
        data={benefits}
        renderItem={({item}) => <BenefitCard benefit={item} />}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray[800],
    marginBottom: 16,
  },
  separator: {
    height: 16,
  },
});

export default BenefitsList;