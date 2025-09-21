import React from 'react';
import {View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {COLORS} from '../constants';

const TabIcon = ({name, focused}) => {
  const getIconName = (name) => {
    switch (name) {
      case 'dashboard':
        return focused ? 'grid' : 'grid-outline';
      case 'qr-code':
        return focused ? 'qr-code' : 'qr-code-outline';
      case 'activity':
        return focused ? 'time' : 'time-outline';
      case 'notifications':
        return focused ? 'notifications' : 'notifications-outline';
      case 'profile':
        return focused ? 'person' : 'person-outline';
      default:
        return 'help-outline';
    }
  };

  return (
    <View style={{alignItems: 'center', justifyContent: 'center'}}>
      <Icon
        name={getIconName(name)}
        size={24}
        color={focused ? COLORS.primary : COLORS.gray[400]}
      />
    </View>
  );
};

export default TabIcon;
