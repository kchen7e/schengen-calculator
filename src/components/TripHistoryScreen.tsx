import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import SwipeableRow from './SwipeableRow';
import { getTripHistoryStyles, useThemedStyles } from '../styles';
import { useTranslation } from '../hooks/useLanguage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getTripHistory } from '../services/TripService';
import { formatTripDate, calculateDaysDifference } from '../services/DateUtils';
import type { TripHistoryScreenProps, TripSummary, AsyncStorageKeys } from '../types';

const TripHistoryScreen: React.FC<TripHistoryScreenProps> = ({ 
  onBack, 
  onTripPress
}) => {
  const [tripHistory, setTripHistory] = useState<TripSummary[]>([]);
  
  // Get themed styles that automatically update when system theme changes
  const tripHistoryStyles = useThemedStyles(getTripHistoryStyles);
  
  // Get language strings that automatically update when language changes
  const { strings: t } = useTranslation();

  useEffect(() => {
    loadTripHistory();
  }, []);

  const loadTripHistory = async (): Promise<void> => {
    try {
      const history = await getTripHistory();
      setTripHistory(history);
    } catch (error) {
      console.error('Error loading trip history:', error);
    }
  };

  const handleDeleteTrip = async (index: number): Promise<void> => {
    try {
      // Remove from state
      const updatedHistory = tripHistory.filter((_, i) => i !== index);
      setTripHistory(updatedHistory);
      
      // Save updated history to AsyncStorage
      await AsyncStorage.setItem('schengenTripHistory' as AsyncStorageKeys, JSON.stringify(updatedHistory));
      
      Alert.alert(t.tripDeleted, t.tripRemovedFromHistory);
    } catch (error) {
      console.error('Error deleting trip:', error);
      Alert.alert(t.error, t.failedToDeleteTrip);
    }
  };
  return (
    <View style={tripHistoryStyles.container}>
      <StatusBar style="auto" />
      <View style={tripHistoryStyles.tripHistoryHeader}>
        <TouchableOpacity 
          style={tripHistoryStyles.backButton} 
          onPress={onBack}
        >
          <Text style={tripHistoryStyles.backButtonText}>{t.back}</Text>
        </TouchableOpacity>
        <Text style={tripHistoryStyles.tripHistoryTitle}>{t.tripHistory}</Text>
      </View>
      
      <ScrollView style={tripHistoryStyles.scrollContainer}>
        {tripHistory.length === 0 ? (
          <View style={tripHistoryStyles.emptyHistoryContainer}>
            <Text style={tripHistoryStyles.emptyHistoryText}>{t.noTripHistoryYet}</Text>
            <Text style={tripHistoryStyles.emptyHistorySubtext}>
              {t.completeTripToSeeHistory}
            </Text>
          </View>
        ) : (
          tripHistory
            .slice()
            .reverse()
            .map((trip, displayIndex) => {
              const actualIndex = tripHistory.length - 1 - displayIndex; // Calculate actual index in original array
              return (
                <SwipeableRow
                  key={trip.id || actualIndex}
                  index={actualIndex}
                  onDelete={handleDeleteTrip}
                  onContentPress={() => onTripPress(trip)}
                >
                  <View style={tripHistoryStyles.tripCard}>
                    <View style={tripHistoryStyles.tripHeader}>
                      <Text style={tripHistoryStyles.tripTitle}>{t.trip} {tripHistory.length - displayIndex}</Text>
                      <View style={tripHistoryStyles.tripHeaderRight}>
                        <Text style={tripHistoryStyles.tripDuration}>{trip.totalDuration} {t.days}</Text>
                      </View>
                    </View>
                    
                    <View style={tripHistoryStyles.tripDates}>
                    <Text style={tripHistoryStyles.tripDate}>
                      {t.from}: {formatTripDate(trip.startDate)}
                    </Text>
                    <Text style={tripHistoryStyles.tripDate}>
                      {t.to}: {formatTripDate(trip.endDate)}
                    </Text>
                  </View>
                  
                  <View style={tripHistoryStyles.tripStats}>
                    <View style={tripHistoryStyles.tripStat}>
                      <Text style={tripHistoryStyles.tripStatNumber}>{trip.totalDaysInSchengen}</Text>
                      <Text style={tripHistoryStyles.tripStatLabel}>{t.schengenDays}</Text>
                    </View>
                    <View style={tripHistoryStyles.tripStat}>
                      <Text style={tripHistoryStyles.tripStatNumber}>{trip.entriesCount}</Text>
                      <Text style={tripHistoryStyles.tripStatLabel}>{t.entries}</Text>
                    </View>
                    <View style={tripHistoryStyles.tripStat}>
                      <Text style={tripHistoryStyles.tripStatNumber}>{trip.exitsCount}</Text>
                      <Text style={tripHistoryStyles.tripStatLabel}>{t.exits}</Text>
                    </View>
                  </View>
                  
                  {trip.countriesVisited && trip.countriesVisited.length > 0 && (
                    <View style={tripHistoryStyles.countriesContainer}>
                      <Text style={tripHistoryStyles.countriesTitle}>{t.countriesVisited}:</Text>
                      <Text style={tripHistoryStyles.countriesText}>
                        {trip.countriesVisited.join(', ')}
                      </Text>
                    </View>
                  )}
                  
                  <View style={tripHistoryStyles.tripCardFooter}>
                    <Text style={tripHistoryStyles.tripCardTapHint}>{t.tapForDetails} • {t.swipeLeftToDelete}</Text>
                  </View>
                </View>
              </SwipeableRow>
              );
            })
        )}
      </ScrollView>
    </View>
  );
};

export default TripHistoryScreen;
