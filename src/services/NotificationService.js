import PushNotification from 'react-native-push-notification';
import {Platform} from 'react-native';

class NotificationService {
  constructor() {
    this.configure();
  }

  configure = () => {
    PushNotification.configure({
      onNotification: function(notification) {
        console.log('NOTIFICATION:', notification);
      },
      requestPermissions: Platform.OS === 'ios',
    });
  };

  showLocalNotification = (title, message, data = {}) => {
    PushNotification.localNotification({
      title,
      message,
      data,
      playSound: true,
      soundName: 'default',
    });
  };

  scheduleLowBalanceAlert = (benefitName, balance) => {
    if (balance < 50) {
      this.showLocalNotification(
        'Low Balance Alert',
        `${benefitName} running low: ${balance} remaining`,
        {type: 'low_balance', benefitName}
      );
    }
  };

  scheduleTransactionSuccess = (amount, location) => {
    this.showLocalNotification(
      'Transaction Success',
      `${amount} redeemed at ${location}`,
      {type: 'transaction', amount, location}
    );
  };
}

export default new NotificationService();
