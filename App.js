// App.js
// ===============================
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {StatusBar, Platform} from 'react-native';

// Screens
import DashboardScreen from './src/screens/DashboardScreen';
import QRCodeScreen from './src/screens/QRCodeScreen';
import ActivityScreen from './src/screens/ActivityScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import ManagerDashboard from './src/screens/ManagerDashboard';

// Context
import {AppProvider} from './src/context/AppContext';

// Components
import TabIcon from './src/components/TabIcon';

const Tab = createBottomTabNavigator();

const App = () => {
  return (
    <AppProvider>
      <NavigationContainer>
        <StatusBar
          barStyle={Platform.OS === 'ios' ? 'light-content' : 'light-content'}
          backgroundColor="#6366f1"
        />
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: 'white',
              borderTopWidth: 1,
              borderTopColor: '#e5e7eb',
              paddingBottom: Platform.OS === 'ios' ? 20 : 5,
              height: Platform.OS === 'ios' ? 85 : 60,
            },
          }}>
          <Tab.Screen
            name="Dashboard"
            component={DashboardScreen}
            options={{
              tabBarIcon: ({focused}) => (
                <TabIcon name="dashboard" focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="QRCode"
            component={QRCodeScreen}
            options={{
              tabBarLabel: 'My QR',
              tabBarIcon: ({focused}) => (
                <TabIcon name="qr-code" focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="Activity"
            component={ActivityScreen}
            options={{
              tabBarIcon: ({focused}) => (
                <TabIcon name="activity" focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="Notifications"
            component={NotificationsScreen}
            options={{
              tabBarLabel: 'Alerts',
              tabBarIcon: ({focused}) => (
                <TabIcon name="notifications" focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              tabBarIcon: ({focused}) => (
                <TabIcon name="profile" focused={focused} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
};

export default App;
