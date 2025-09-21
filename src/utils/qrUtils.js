export const generateEmployeeQRData = (user) => {
  return JSON.stringify({
    employeeId: user.employeeId,
    name: user.name,
    company: user.company,
    department: user.department,
    timestamp: Date.now(),
    version: '1.0',
  });
};

export const parseQRData = (qrString) => {
  try {
    return JSON.parse(qrString);
  } catch (error) {
    console.error('Error parsing QR data:', error);
    return null;
  }
};

export const validateQRData = (qrData) => {
  if (!qrData || typeof qrData !== 'object') {
    return false;
  }

  const requiredFields = ['employeeId', 'name', 'company', 'timestamp'];
  return requiredFields.every(field => qrData.hasOwnProperty(field));
};

export const isQRExpired = (timestamp, expiryHours = 24) => {
  const now = Date.now();
  const expiryTime = timestamp + (expiryHours * 60 * 60 * 1000);
  return now > expiryTime;
};

// ===============================
// Installation and Setup Instructions
// ===============================

/*
INSTALLATION INSTRUCTIONS:

1. Initialize React Native Project:
   npx react-native init BenefitsQRApp
   cd BenefitsQRApp

2. Install Dependencies:
   npm install react-native-qrcode-scanner react-native-camera react-native-permissions
   npm install react-native-vector-icons @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack
   npm install react-native-screens react-native-safe-area-context react-native-async-storage
   npm install react-native-push-notification react-native-svg react-native-qrcode-svg react-native-linear-gradient

3. iOS Setup:
   cd ios && pod install && cd ..
   
4. Android Setup:
   - Add permissions to android/app/src/main/AndroidManifest.xml:
     <uses-permission android:name="android.permission.CAMERA" />
     <uses-permission android:name="android.permission.VIBRATE" />
     <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED"/>

5. Vector Icons Setup:
   - iOS: Add fonts to Info.plist
   - Android: Add fonts to android/app/build.gradle

6. Run the app:
   npm run android
   npm run ios
   npm run macos (for macOS support)

FOLDER STRUCTURE:
BenefitsQRApp/
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── TabIcon.js
│   │   ├── StatsOverview.js
│   │   ├── BenefitsList.js
│   │   ├── BenefitCard.js
│   │   ├── ActivityItem.js
│   │   ├── NotificationItem.js
│   │   └── QRScanner.js
│   ├── screens/
│   │   ├── DashboardScreen.js
│   │   ├── QRCodeScreen.js
│   │   ├── ActivityScreen.js
│   │   ├── NotificationsScreen.js
│   │   ├── ProfileScreen.js
│   │   └── ManagerDashboard.js
│   ├── context/
│   │   └── AppContext.js
│   ├── reducers/
│   │   └── appReducer.js
│   ├── services/
│   │   └── NotificationService.js
│   ├── utils/
│   │   └── qrUtils.js
│   └── constants/
│       └── index.js
├── App.js
└── package.json

FEATURES:
✅ Cross-platform (iOS, Android, macOS)
✅ QR Code generation and scanning
✅ Push notifications
✅ Offline data storage
✅ Manager and Employee roles
✅ Real-time benefit tracking
✅ Usage analytics
✅ Modern UI with animations
✅ Modular architecture
✅ State management with Context + Reducer
*/