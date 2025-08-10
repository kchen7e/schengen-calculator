import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { getAppStyles, useThemedStyles, useSystemTheme } from '../styles';
import { useTranslation } from '../hooks/useLanguage';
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
    // Start location monitoring when app loads (always running)
    const initializeApp = async () => {
      try {
        await startLocationMonitoring();
        console.log('Location monitoring started on app launch');
      } catch (error) {
        console.warn('Failed to start location monitoring on app launch:', error);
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
      Alert.alert('Error', 'Failed to start tracking');
    }
  };

  const handleStopTracking = async () => {
    try {
      await stopTracking();
      await loadTripStatus(); // Refresh display
    } catch (error) {
      console.error('Error stopping tracking:', error);
      Alert.alert('Error', 'Failed to stop tracking');
    }
  };


  const formatDate = (timestamp: number | null): string => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short', 
      day: 'numeric',
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });
  };

  const formatDateTime = (timestamp: number | null): string => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });
  };

  const formatCurrentLocation = (): string => {
    if (!tripStatus.currentCountry) {
      return tripStatus.isTracking ? 'Tracking...' : 'Not tracking';
    }
    return tripStatus.currentCountry;
  };

  return (
    <View style={appStyles.container}>
      <StatusBar style={useSystemTheme()} />
      <ScrollView style={appStyles.scrollContainer}>
        <Text style={appStyles.title}>Schengen Calculator</Text>

        {/* Trip Status Display */}
        <View style={appStyles.infoContainer}>
          <View style={appStyles.historyItem}>
            <Text style={appStyles.historyType}>Days Used in Schengen</Text>
            <Text style={appStyles.historyDate}>{tripStatus.daysUsedInSchengen} days</Text>
          </View>
          <View style={appStyles.historyItem}>
            <Text style={appStyles.historyType}>Days Remaining</Text>
            <Text style={appStyles.historyDate}>{tripStatus.daysRemaining} days</Text>
          </View>
          <View style={appStyles.historyItem}>
            <Text style={appStyles.historyType}>Current Location</Text>
            <Text style={appStyles.historyDate}>{formatCurrentLocation()}</Text>
          </View>
          <View style={appStyles.historyItem}>
            <Text style={appStyles.historyType}>Schengen Entries (180 days)</Text>
            <Text style={appStyles.historyDate}>{tripStatus.schengenEntries}</Text>
          </View>
          <View style={appStyles.historyItem}>
            <Text style={appStyles.historyType}>Schengen Exits (180 days)</Text>
            <Text style={appStyles.historyDate}>{tripStatus.schengenExits}</Text>
          </View>
          {tripStatus.tripStartDate && (
            <View style={appStyles.historyItem}>
              <Text style={appStyles.historyType}>Trip Start Date</Text>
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
              {tripStatus.isTracking ? 'Stop Tracking' : 'Start Tracking'}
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
              ? 'Currently in an active Schengen trip. Days are calculated from all entries in the last 180 days.'
              : 'Track your Schengen area visits and calculate remaining days within the 90/180 day rule.'
            }
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default MainScreen;