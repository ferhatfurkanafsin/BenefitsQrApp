import React, {createContext, useContext, useReducer, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {initialState, appReducer} from '../reducers/appReducer';
import {STORAGE_KEYS} from '../constants';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({children}) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from AsyncStorage on app start
  useEffect(() => {
    loadStoredData();
  }, []);

  // Save data to AsyncStorage when state changes
  useEffect(() => {
    saveDataToStorage();
  }, [state]);

  const loadStoredData = async () => {
    try {
      const storedBenefits = await AsyncStorage.getItem(STORAGE_KEYS.BENEFITS);
      const storedActivity = await AsyncStorage.getItem(STORAGE_KEYS.ACTIVITY);
      const storedNotifications = await AsyncStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);

      if (storedBenefits) {
        dispatch({
          type: 'SET_BENEFITS',
          payload: JSON.parse(storedBenefits),
        });
      }

      if (storedActivity) {
        dispatch({
          type: 'SET_ACTIVITY',
          payload: JSON.parse(storedActivity),
        });
      }

      if (storedNotifications) {
        dispatch({
          type: 'SET_NOTIFICATIONS',
          payload: JSON.parse(storedNotifications),
        });
      }
    } catch (error) {
      console.error('Error loading stored data:', error);
    }
  };

  const saveDataToStorage = async () => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.BENEFITS,
        JSON.stringify(state.benefits),
      );
      await AsyncStorage.setItem(
        STORAGE_KEYS.ACTIVITY,
        JSON.stringify(state.recentActivity),
      );
      await AsyncStorage.setItem(
        STORAGE_KEYS.NOTIFICATIONS,
        JSON.stringify(state.notifications),
      );
    } catch (error) {
      console.error('Error saving data to storage:', error);
    }
  };

  return (
    <AppContext.Provider value={{state, dispatch}}>
      {children}
    </AppContext.Provider>
  );
};