import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { Alert, Platform, BackHandler } from 'react-native';
import type { PermissionStatus } from '../types';

// Request all necessary permissions
export async function requestPermissions(): Promise<boolean> {
  try {
    // Request notification permissions
    const { status: notificationStatus } = await Notifications.requestPermissionsAsync();
    if (notificationStatus !== 'granted') {
      Alert.alert('Permission required', 'Notification permission is required for tracking alerts.');
    }

    // Request location permissions
    const { status: foregroundStatus } = await Location.requestForegroundPermissionsAsync();
    if (foregroundStatus !== 'granted') {
      Alert.alert(
        'Location Permission Required',
        'This app requires precise location access to function. The app will now close.',
        [
          {
            text: 'OK',
            onPress: () => {
              if (Platform.OS === 'android') {
                BackHandler.exitApp();
              } else {
                // On iOS, we can't force exit, but we can show a message
                Alert.alert(
                  'App Cannot Function',
                  'Please close the app and grant location permissions in Settings to use this app.',
                  [{ text: 'OK' }]
                );
              }
            }
          }
        ]
      );
      return false;
    }

    // Check if precise location is enabled
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
      timeInterval: 15000, // 15 second timeout
      distanceInterval: 10000, // Accept location up to 10 seconds old
    });
    
    if (!location || !location.coords || (location.coords.accuracy && location.coords.accuracy > 100)) {
      Alert.alert(
        'Precise Location Required',
        `This app requires precise location (GPS) to be enabled. Current accuracy: ${location?.coords?.accuracy || 'unknown'}m. Please enable precise location in your device settings and restart the app.`,
        [
          {
            text: 'OK',
            onPress: () => {
              if (Platform.OS === 'android') {
                BackHandler.exitApp();
              } else {
                Alert.alert(
                  'App Cannot Function',
                  'Please close the app, enable precise location in Settings, and restart the app.',
                  [{ text: 'OK' }]
                );
              }
            }
          }
        ]
      );
      return false;
    }

    // Request background location permissions
    const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
    if (backgroundStatus !== 'granted') {
      Alert.alert(
        'Background Location Required',
        'This app requires background location access to automatically detect Schengen entries and exits. The app will now close.',
        [
          {
            text: 'OK',
            onPress: () => {
              if (Platform.OS === 'android') {
                BackHandler.exitApp();
              } else {
                Alert.alert(
                  'App Cannot Function',
                  'Please close the app and grant background location permissions in Settings to use this app.',
                  [{ text: 'OK' }]
                );
              }
            }
          }
        ]
      );
      return false;
    }

    console.log('All permissions granted successfully');
    return true;
  } catch (error) {
    console.error('Error requesting permissions:', error);
    Alert.alert(
      'Permission Error',
      'Failed to check permissions. The app will now close.',
      [
        {
          text: 'OK',
          onPress: () => {
            if (Platform.OS === 'android') {
              BackHandler.exitApp();
            } else {
              Alert.alert(
                'App Cannot Function',
                'Please close the app and try again.',
                [{ text: 'OK' }]
              );
            }
          }
        }
      ]
    );
    return false;
  }
}

// Check existing permissions
export async function checkPermissions(): Promise<boolean> {
  try {
    const { status: foregroundStatus } = await Location.getForegroundPermissionsAsync();
    const { status: backgroundStatus } = await Location.getBackgroundPermissionsAsync();
    
    if (foregroundStatus !== 'granted' || backgroundStatus !== 'granted') {
      Alert.alert(
        'Permissions Lost',
        'Required location permissions have been revoked. The app will now close.',
        [
          {
            text: 'OK',
            onPress: () => {
              if (Platform.OS === 'android') {
                BackHandler.exitApp();
              } else {
                Alert.alert(
                  'App Cannot Function',
                  'Please close the app and restore location permissions in Settings.',
                  [{ text: 'OK' }]
                );
              }
            }
          }
        ]
      );
      return false;
    }
    return true;
  } catch (error) {
    console.error('Error checking permissions:', error);
    return false;
  }
}

// Get permission status details
export async function getPermissionStatus(): Promise<PermissionStatus> {
  try {
    const { status: foregroundStatus } = await Location.getForegroundPermissionsAsync();
    const { status: backgroundStatus } = await Location.getBackgroundPermissionsAsync();
    const { status: notificationStatus } = await Notifications.getPermissionsAsync();
    
    return {
      foreground: foregroundStatus === 'granted',
      background: backgroundStatus === 'granted',
      notifications: notificationStatus === 'granted'
    };
  } catch (error) {
    console.error('Error getting permission status:', error);
    return {
      foreground: false,
      background: false,
      notifications: false
    };
  }
}
