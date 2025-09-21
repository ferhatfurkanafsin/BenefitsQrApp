import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Alert,
  Animated,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useApp} from '../context/AppContext';
import {COLORS} from '../constants';

const {width, height} = Dimensions.get('window');

const QRScanner = () => {
  const {state, dispatch} = useApp();
  const {scannerActive} = state;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Pulse animation for scanning indicator
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    
    if (scannerActive) {
      pulse.start();
    } else {
      pulse.stop();
      pulseAnim.setValue(1);
    }
    
    return () => pulse.stop();
  }, [scannerActive, pulseAnim]);

  const handleMockScan = () => {
    // Mock successful scan data
    const mockScanData = {
      type: 'benefit_redemption',
      partnerId: 'PARTNER-001',
      partnerName: 'Office Cafeteria',
      amount: 12.50,
      benefitType: 'food'
    };

    // Update benefit balance
    dispatch({
      type: 'UPDATE_BENEFIT_BALANCE',
      payload: {
        benefitId: 1, // Meal Vouchers
        amount: mockScanData.amount,
      }
    });

    // Add activity
    dispatch({
      type: 'ADD_ACTIVITY',
      payload: {
        id: Date.now(),
        benefit: 'Meal Vouchers',
        amount: -mockScanData.amount,
        location: mockScanData.partnerName,
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        date: new Date().toLocaleDateString(),
        status: 'success'
      }
    });

    // Add notification
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        id: Date.now(),
        title: 'Transaction Success!',
        message: `${mockScanData.amount} redeemed at ${mockScanData.partnerName}`,
        time: 'Now',
        type: 'success'
      }
    });

    // Set scanned data and close scanner
    dispatch({type: 'SET_SCANNED_DATA', payload: mockScanData});
    dispatch({type: 'SET_SCANNER_ACTIVE', payload: false});

    Alert.alert(
      'Scan Successful!',
      `${mockScanData.amount} redeemed at ${mockScanData.partnerName}`,
      [{text: 'OK'}]
    );
  };

  const handleClose = () => {
    dispatch({type: 'SET_SCANNER_ACTIVE', payload: false});
  };

  return (
    <Modal
      visible={scannerActive}
      transparent={true}
      animationType="fade"
      onRequestClose={handleClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Icon name="camera-outline" size={48} color={COLORS.primary} />
          <Text style={styles.title}>QR Scanner Active</Text>
          <Text style={styles.subtitle}>Position QR code within the frame</Text>
          
          {/* Mock scanning area */}
          <View style={styles.scanArea}>
            <Animated.View 
              style={[
                styles.scanIndicator,
                {transform: [{scale: pulseAnim}]}
              ]}>
              <Icon name="scan-outline" size={32} color={COLORS.primary} />
              <Text style={styles.scanText}>Scanning...</Text>
            </Animated.View>
          </View>
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.mockButton]}
              onPress={handleMockScan}>
              <Text style={styles.mockButtonText}>Mock Scan</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={handleClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    margin: 16,
    maxWidth: width * 0.9,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray[800],
    marginTop: 16,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray[600],
    textAlign: 'center',
    marginBottom: 24,
  },
  scanArea: {
    width: 200,
    height: 200,
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
    borderRadius: 12,
    backgroundColor: COLORS.gray[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  scanIndicator: {
    alignItems: 'center',
  },
  scanText: {
    fontSize: 14,
    color: COLORS.gray[500],
    marginTop: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  mockButton: {
    backgroundColor: COLORS.primary,
  },
  mockButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: COLORS.gray[200],
  },
  cancelButtonText: {
    color: COLORS.gray[700],
    fontSize: 16,
    fontWeight: '600',
  },
});

export default QRScanner;
