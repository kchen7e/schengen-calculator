import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { getAppStyles, useThemedStyles, useStatusBarTheme } from '../styles';
import { useTranslation } from '../hooks/useLanguage';
import { formatCountryDisplay } from '../data/schengenData';
import { getCountryName } from '../data/languageData';
import { TripService } from '../services/TripService';
import { startTracking, stopTracking, isTrackingActive, startLocationMonitoring } from '../services/LocationTrackingService';
import type { MainScreenProps } from '../types';

const MainScreen: React.FC<MainScreenProps> = ({ onViewTripHistory, onViewSettings }) => {
  const appStyles = useThemedStyles(getAppStyles);
  const { strings: t } = useTranslation();
  
  // State for displaying trip data (read-only from TripService)
  const [tripStatus, setTripStatus] = useState({
    isInTrip: false,
    isTracking: false,
    currentCountry: null as string | null,
    schengenEntries: 0,
    schengenExits: 0,
    daysUsedInSchengen: 0,
    daysRemaining: 90,
    tripStartDate: null as number | null
  });

  // Load trip status from TripService
  const loadTripStatus = async () => {
    try {
      const status = await TripService.getCurrentTripStatus();
      const isCurrentlyTracking = await isTrackingActive();
      
      setTripStatus({
        ...status,
        isTracking: isCurrentlyTracking
      });
    } catch (error) {
      console.error('Error loading trip status:', error);
    }
  };

  useEffect(() => {
    // Restore background monitoring only if the user previously started tracking.
    const initializeApp = async () => {
      try {
        const trackingActive = await isTrackingActive();
        if (trackingActive) {
          await startLocationMonitoring();
          console.log('Location monitoring restored on app launch');
        }
      } catch (error) {
        console.warn('Failed to restore location monitoring on app launch:', error);
      }
      
      await loadTripStatus();
    };
    
    initializeApp();
    
    // Refresh status every 5 seconds to show real-time location updates
    const interval = setInterval(loadTripStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleStartTracking = async () => {
    try {
      await startTracking();
      await loadTripStatus(); // Refresh display
    } catch (error) {
      console.error('Error starting tracking:', error);
      Alert.alert(t.error, t.failedToStartTracking);
    }
  };

  const handleStopTracking = async () => {
    try {
      await stopTracking();
      await loadTripStatus(); // Refresh display
    } catch (error) {
      console.error('Error stopping tracking:', error);
      Alert.alert(t.error, t.failedToStopTracking);
    }
  };


  const formatDate = (timestamp: number | null): string => {
    if (!timestamp) return t.notAvailable;
    return new Date(timestamp).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short', 
      day: 'numeric',
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });
  };

  const formatDateTime = (timestamp: number | null): string => {
    if (!timestamp) return t.notAvailable;
    return new Date(timestamp).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });
  };

  const formatCurrentLocation = (): string => {
    if (!tripStatus.currentCountry) {
      return tripStatus.isTracking ? t.tracking : t.notTracking;
    }
    return formatCountryDisplay(tripStatus.currentCountry, undefined, getCountryName(tripStatus.currentCountry, t));
  };

  return (
    <View style={appStyles.container}>
      <StatusBar style={useStatusBarTheme()} />
      <ScrollView contentContainerStyle={appStyles.scrollContainer}>
        <Text style={appStyles.title}>{t.schengenCalculator}</Text>

        {/* Trip Status Display */}
        <View style={appStyles.infoContainer}>
          <View style={appStyles.historyItem}>
            <Text style={appStyles.historyType}>{t.daysUsedInSchengen}</Text>
            <Text style={appStyles.historyDate}>{tripStatus.daysUsedInSchengen} {t.days}</Text>
          </View>
          <View style={appStyles.historyItem}>
            <Text style={appStyles.historyType}>{t.daysRemaining}</Text>
            <Text style={appStyles.historyDate}>{tripStatus.daysRemaining} {t.days}</Text>
          </View>
          <View style={appStyles.historyItem}>
            <Text style={appStyles.historyType}>{t.currentLocation}</Text>
            <Text style={appStyles.historyDate}>{formatCurrentLocation()}</Text>
          </View>
          <View style={appStyles.historyItem}>
            <Text style={appStyles.historyType}>{t.schengenEntries180Days}</Text>
            <Text style={appStyles.historyDate}>{tripStatus.schengenEntries}</Text>
          </View>
          <View style={appStyles.historyItem}>
            <Text style={appStyles.historyType}>{t.schengenExits180Days}</Text>
            <Text style={appStyles.historyDate}>{tripStatus.schengenExits}</Text>
          </View>
          {tripStatus.tripStartDate && (
            <View style={appStyles.historyItem}>
              <Text style={appStyles.historyType}>{t.tripStartDate}</Text>
              <Text style={appStyles.historyDate}>{formatDate(tripStatus.tripStartDate)}</Text>
            </View>
          )}
        </View>

        <View style={appStyles.buttonContainer}>
          {/* Dynamic Start/Stop Tracking Button */}
          <TouchableOpacity 
            style={tripStatus.isTracking ? appStyles.stopButton : appStyles.startButton} 
            onPress={tripStatus.isTracking ? handleStopTracking : handleStartTracking}
          >
            <Text style={appStyles.buttonText}>
              {tripStatus.isTracking ? t.stopTracking : t.startTracking}
            </Text>
          </TouchableOpacity>
          
          
          <TouchableOpacity style={appStyles.historyButton} onPress={onViewTripHistory}>
            <Text style={appStyles.buttonText}>{t.viewTripHistory}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={appStyles.historyButton} onPress={onViewSettings}>
            <Text style={appStyles.buttonText}>{t.settings}</Text>
          </TouchableOpacity>
        </View>
        
        <View style={appStyles.infoContainer}>
          <Text style={appStyles.infoText}>
            {tripStatus.isInTrip 
              ? t.activeSchengenTripInfo
              : t.schengenRuleInfo
            }
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default MainScreen;
