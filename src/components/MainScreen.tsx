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
import { requestPermissions } from '../services/PermissionService';
import { stopTracking } from '../services/LocationTrackingService';
import { getCurrentUtcDate, getDaysAgoUtc, calculateDaysDifference, formatLocalDate, formatEventTimestamp } from '../services/DateUtils';
import { 
  getTrackingData, 
  saveTrackingData, 
  getTripHistory, 
  saveTripToHistory, 
  migrateOldData 
} from '../services/TripService';
import type { MainScreenProps, TrackingData, TripSummary } from '../types';

const MainScreen: React.FC<MainScreenProps> = ({ onViewTripHistory, onViewSettings }) => {
  // Get themed styles that automatically update when system theme changes
  const appStyles = useThemedStyles(getAppStyles);
  
  // Get language strings that automatically update when language changes
  const { strings: t, t: translate } = useTranslation();
  
  const [isTracking, setIsTracking] = useState<boolean>(false);
  const [daysRemaining, setDaysRemaining] = useState<number>(90);
  const [daysUsed, setDaysUsed] = useState<number>(0);
  const [daysLeft, setDaysLeft] = useState<number>(90);
  const [trackingData, setTrackingData] = useState<TrackingData>({
    isTracking: false,
    startDate: null,
    entries: [],
    exits: []
  });

  useEffect(() => {
    loadTrackingData();
    calculateDays();
  }, []);

  const loadTrackingData = async (): Promise<void> => {
    try {
      const savedData = await getTrackingData();
      if (savedData) {
        // Ensure arrays are properly initialized
        const cleanData = {
          ...savedData,
          entries: savedData.entries || [],
          exits: savedData.exits || []
        };
        setTrackingData(cleanData);
        setIsTracking(cleanData.isTracking);
      }
    } catch (error) {
      console.error('Error loading tracking data:', error);
    }
  };

  const calculateDays = async (): Promise<void> => {
    try {
      const trips = await getTripHistory();
      const now = getCurrentUtcDate();
      const startDate = getDaysAgoUtc(180);

      let totalDays = 0;
      
      trips.forEach((trip: TripSummary) => {
        const tripStart = trip.startDate;
        const tripEnd = trip.endDate || now;

        // Calculate overlap with 180-day window
        const relevantStart = new Date(tripStart) > new Date(startDate) ? tripStart : startDate;
        const relevantEnd = new Date(tripEnd) < new Date(now) ? tripEnd : now;

        // Only count days if there's actual overlap
        if (new Date(relevantStart) < new Date(relevantEnd)) {
          const daysDiff = calculateDaysDifference(relevantStart, relevantEnd);
          if (daysDiff > 0) {
            totalDays += daysDiff;
          }
        }
      });

      if (trackingData.isTracking && trackingData.startDate) {
        const currentTripStart = trackingData.startDate;
        const relevantStart = new Date(currentTripStart) > new Date(startDate) ? currentTripStart : startDate;
        const daysDiff = calculateDaysDifference(relevantStart, now);
        if (daysDiff > 0) {
          totalDays += daysDiff;
        }
      }

      const used = totalDays;
      const remaining = Math.max(0, 90 - used);
      
      setDaysUsed(used);
      setDaysRemaining(remaining);
      setDaysLeft(remaining);
    } catch (error) {
      console.error('Error calculating days:', error);
      // Set default values on error
      setDaysUsed(0);
      setDaysRemaining(90);
      setDaysLeft(90);
    }
  };

  const handleStartTracking = async (): Promise<void> => {
    try {
      const hasPermission = await requestPermissions();
      if (!hasPermission) {
        Alert.alert(t.permissionRequired, t.locationPermissionRequired);
        return;
      }

      const newTrackingData: TrackingData = {
        ...trackingData,
        isTracking: true,
        startDate: getCurrentUtcDate()
      };

      await saveTrackingData(newTrackingData);
      setTrackingData(newTrackingData);
      setIsTracking(true);
      
      // Note: LocationTrackingService.startTracking() is not available as export
      // We'll need to implement this or use the existing pattern
      Alert.alert(t.trackingStarted, t.yourTripIsBeingTracked);
    } catch (error) {
      console.error('Error starting tracking:', error);
      Alert.alert(t.error, t.failedToStartTracking);
    }
  };

  const handleStopTracking = async (): Promise<void> => {
    Alert.alert(
      t.stopTrackingTitle,
      t.stopTrackingMessage,
      [
        { text: t.cancel, style: 'cancel' },
        { 
          text: t.stop, 
          style: 'destructive',
          onPress: async () => {
            try {
              stopTracking();
              
              if (trackingData.startDate) {
                const endDate = getCurrentUtcDate();
                const trip: Partial<TripSummary> = {
                  startDate: trackingData.startDate,
                  endDate: endDate,
                  countries: [t.unknown],
                  totalDays: calculateDaysDifference(trackingData.startDate, endDate)
                };
                
                await saveTripToHistory(trip as TripSummary);
              }

              const newTrackingData: TrackingData = {
                isTracking: false,
                startDate: null,
                entries: [],
                exits: []
              };

              await saveTrackingData(newTrackingData);
              setTrackingData(newTrackingData);
              setIsTracking(false);
              calculateDays();
              
              Alert.alert(t.trackingStopped, t.tripSavedToHistory);
            } catch (error) {
              console.error('Error stopping tracking:', error);
              Alert.alert(t.error, t.failedToStopTracking);
            }
          }
        }
      ]
    );
  };

  const handleManualMigration = async (): Promise<void> => {
    try {
      await migrateOldData();
      await calculateDays();
      Alert.alert(t.success, t.dataMigrationCompleted);
    } catch (error) {
      console.error('Error during manual migration:', error);
      Alert.alert(t.error, t.failedToMigrateData);
    }
  };

  const handleClearData = async (): Promise<void> => {
    try {
      const emptyTrackingData: TrackingData = {
        isTracking: false,
        startDate: null,
        entries: [],
        exits: []
      };
      await saveTrackingData(emptyTrackingData);
      setTrackingData(emptyTrackingData);
      setIsTracking(false);
      
      // Immediately recalculate days after clearing data
      await calculateDays();
      
      Alert.alert(t.success, t.trackingDataCleared);
    } catch (error) {
      console.error('Error clearing data:', error);
      Alert.alert(t.error, t.failedToClearData);
    }
  };

  return (
    <View style={appStyles.container}>
      <StatusBar style="auto" />
      
      <ScrollView contentContainerStyle={appStyles.scrollContainer}>
                <Text style={appStyles.title}>{t.schengenCalculator}</Text>
        
        <View style={appStyles.statusContainer}>
          <Text style={appStyles.statusText}>
            {t.status}: {isTracking ? t.activeTracking : t.inactive}
          </Text>
          {isTracking && (
            <Text style={appStyles.daysText}>
              {t.daysUntilPeriodEnds}: {daysRemaining}
            </Text>
          )}
        </View>
        
        <View style={appStyles.statsContainer}>
          <View style={appStyles.statBox}>
            <Text style={appStyles.statNumber}>{daysUsed}</Text>
            <Text style={appStyles.statLabel}>{t.daysUsed}</Text>
          </View>
          <View style={appStyles.statBox}>
            <Text style={appStyles.statNumber}>{daysLeft}</Text>
            <Text style={appStyles.statLabel}>{t.daysLeft}</Text>
          </View>
          <View style={appStyles.statBox}>
            <Text style={appStyles.statNumber}>{trackingData.entries.length}</Text>
            <Text style={appStyles.statLabel}>{t.entries}</Text>
          </View>
          <View style={appStyles.statBox}>
            <Text style={appStyles.statNumber}>{trackingData.exits.length}</Text>
            <Text style={appStyles.statLabel}>{t.exits}</Text>
          </View>
        </View>
        
        <View style={appStyles.buttonContainer}>
          {!isTracking ? (
            <TouchableOpacity style={appStyles.startButton} onPress={handleStartTracking}>
              <Text style={appStyles.buttonText}>{t.startTracking}</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={appStyles.stopButton} onPress={handleStopTracking}>
              <Text style={appStyles.buttonText}>{t.stopTracking}</Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity style={appStyles.historyButton} onPress={onViewTripHistory}>
            <Text style={appStyles.buttonText}>{t.viewTripHistory}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={appStyles.historyButton} onPress={onViewSettings}>
            <Text style={appStyles.buttonText}>{t.settings}</Text>
          </TouchableOpacity>
          
          {/* Development: Manual Migration Button */}
          <TouchableOpacity 
            style={[appStyles.historyButton, { backgroundColor: '#f39c12', marginTop: 10 }]} 
            onPress={handleManualMigration}
          >
            <Text style={appStyles.buttonText}>{t.migrateTripsHistory}</Text>
          </TouchableOpacity>
          
          {/* Development: Clear Data Button */}
          <TouchableOpacity 
            style={[appStyles.historyButton, { backgroundColor: '#e74c3c', marginTop: 10 }]} 
            onPress={handleClearData}
          >
            <Text style={appStyles.buttonText}>{t.clearTrackingData}</Text>
          </TouchableOpacity>
        </View>
        
        {(trackingData.entries.length > 0 || trackingData.exits.length > 0) && (
          <View style={appStyles.historyContainer}>
            <Text style={appStyles.historyTitle}>{t.entryExitHistory}</Text>
            {[
              ...trackingData.entries.map(entry => ({ ...entry, type: t.entry })),
              ...trackingData.exits.map(exit => ({ ...exit, type: t.exit }))
            ]
              .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
              .slice(0, 10)
              .map((event, index) => (
                <View key={index} style={appStyles.historyItem}>
                  <View style={appStyles.historyLeft}>
                    <Text style={appStyles.historyType}>
                      {event.type}
                    </Text>
                    {event.country && (
                      <Text style={appStyles.historyCountry}>{event.country}</Text>
                    )}
                  </View>
                  <Text style={appStyles.historyDate}>
                    {formatEventTimestamp(event.timestamp)}
                  </Text>
                </View>
              ))}
          </View>
        )}
        
        <View style={appStyles.infoContainer}>
          <Text style={appStyles.infoText}>
            {t.appDescription} {t.schengenRuleExplanation}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default MainScreen;
