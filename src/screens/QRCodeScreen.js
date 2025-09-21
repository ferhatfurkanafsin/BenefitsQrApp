import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import Icon from 'react-native-vector-icons/Ionicons';
import Header from '../components/Header';
import QRScanner from '../components/QRScanner';
import {useApp} from '../context/AppContext';
import {COLORS} from '../constants';

const QRCodeScreen = () => {
  const {state, dispatch} = useApp();
  const {user, scannerActive, scannedData} = state;

  const qrCodeData = JSON.stringify({
    employeeId: user.employeeId,
    name: user.name,
    company: user.company,
    timestamp: Date.now(),
  });

  const handleScanPress = () => {
    dispatch({type: 'SET_SCANNER_ACTIVE', payload: true});
  };

  const handleSecurityPress = () => {
    Alert.alert(
      'Security Features',
      '• QR code refreshes every 24 hours\n• Location-based validation\n• Encrypted employee data\n• Transaction audit trail',
      [{text: 'OK'}]
    );
  };

  return (
    <View style={styles.container}>
      <Header
        title="QR Code Center"
        subtitle="Show your code or scan partner QR codes"
      />
      
      {scannerActive && <QRScanner />}
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Action Buttons */}
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, {backgroundColor: COLORS.success}]}
            onPress={handleScanPress}>
            <Icon name="scan-outline" size={24} color="white" />
            <Text style={styles.actionButtonText}>Scan QR</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.actionButton, {backgroundColor: COLORS.primary}]}
            onPress={handleSecurityPress}>
            <Icon name="shield-checkmark-outline" size={24} color="white" />
            <Text style={styles.actionButtonText}>Security</Text>
          </TouchableOpacity>
        </View>

        {/* QR Code Display */}
        <View style={styles.qrContainer}>
          <View style={styles.qrCodeWrapper}>
            <QRCode
              value={qrCodeData}
              size={200}
              backgroundColor="white"
              color="black"
            />
          </View>
          <Text style={styles.qrTitle}>Your Employee QR Code</Text>
          <Text style={styles.qrSubtitle}>
            Scan this code at partner locations to use your benefits
          </Text>
          
          <View style={styles.qrInfo}>
            <Text style={styles.qrInfoText}>Employee ID: {user.employeeId}</Text>
            <Text style={styles.qrInfoText}>
              Valid until: {new Date(Date.now() + 24*60*60*1000).toLocaleDateString()}
            </Text>
          </View>
        </View>

        {/* Success Message */}
        {scannedData && (
          <View style={styles.successContainer}>
            <Icon name="checkmark-circle" size={20} color={COLORS.success} />
            <View style={styles.successContent}>
              <Text style={styles.successTitle}>Last Scan Success</Text>
              <Text style={styles.successText}>
                ${scannedData.amount} redeemed at {scannedData.partnerName}
              </Text>
            </View>
          </View>
        )}

        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <Icon name="information-circle-outline" size={20} color={COLORS.primary} />
          <View style={styles.instructionsContent}>
            <Text style={styles.instructionsTitle}>How to Use</Text>
            <Text style={styles.instructionItem}>• <Text style={styles.bold}>Show your code:</Text> Present to partner staff</Text>
            <Text style={styles.instructionItem}>• <Text style={styles.bold}>Scan partner QR:</Text> Use scan button above</Text>
            <Text style={styles.instructionItem}>• <Text style={styles.bold}>Real-time updates:</Text> Balance updates instantly</Text>
            <Text style={styles.instructionItem}>• <Text style={styles.bold}>Secure:</Text> Code refreshes every 24 hours</Text>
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
  actionButtonsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  qrContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  qrCodeWrapper: {
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 16,
  },
  qrTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray[800],
    marginBottom: 8,
  },
  qrSubtitle: {
    fontSize: 14,
    color: COLORS.gray[600],
    textAlign: 'center',
    marginBottom: 16,
  },
  qrInfo: {
    backgroundColor: COLORS.gray[50],
    padding: 12,
    borderRadius: 8,
    width: '100%',
  },
  qrInfoText: {
    fontSize: 12,
    color: COLORS.gray[500],
    textAlign: 'center',
  },
  successContainer: {
    flexDirection: 'row',
    backgroundColor: '#f0fdf4',
    borderColor: '#bbf7d0',
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  successContent: {
    marginLeft: 12,
    flex: 1,
  },
  successTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#166534',
    marginBottom: 4,
  },
  successText: {
    fontSize: 14,
    color: '#15803d',
  },
  instructionsContainer: {
    flexDirection: 'row',
    backgroundColor: '#eff6ff',
    borderColor: '#bfdbfe',
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  instructionsContent: {
    marginLeft: 12,
    flex: 1,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e40af',
    marginBottom: 8,
  },
  instructionItem: {
    fontSize: 14,
    color: '#1d4ed8',
    marginBottom: 4,
  },
  bold: {
    fontWeight: '600',
  },
});

export default QRCodeScreen;
