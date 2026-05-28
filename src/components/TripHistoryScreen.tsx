import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { getAppStyles, useThemedStyles, useStatusBarTheme, getTripHistoryStyles } from '../styles';
import { useTranslation } from '../hooks/useLanguage';
import { TripService } from '../services/TripService';
import { formatCountryDisplay } from '../data/schengenData';
import { getCountryName } from '../data/languageData';
import { calculateInclusiveCalendarDays } from '../services/SchengenRuleCalculator';
import SwipeableRow from './SwipeableRow';
import TripDetailsModal from './TripDetailsModal';
import type { TripHistoryScreenProps, Trip } from '../types';

const TripHistoryScreen: React.FC<TripHistoryScreenProps> = ({ onBack }) => {
  const appStyles = useThemedStyles(getAppStyles);
  const tripHistoryStyles = useThemedStyles(getTripHistoryStyles);
  const { strings: t } = useTranslation();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [selectedTripForModal, setSelectedTripForModal] = useState<Trip | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    const loadTrips = async () => {
      try {
        const tripHistory = await TripService.getTripHistory();
        console.log('Loaded trip history:', JSON.stringify(tripHistory, null, 2));
        if (tripHistory && tripHistory.trips && Array.isArray(tripHistory.trips)) {
          setTrips(tripHistory.trips);
          console.log(`Found ${tripHistory.trips.length} trips`);
        } else {
          setTrips([]);
          console.log('No trips found or invalid format');
        }
      } catch (error) {
        console.error('Error loading trips:', error);
        setTrips([]);
      }
    };

    loadTrips();
    
    // Auto-refresh every 10 seconds to show real-time updates (reduced frequency)
    const interval = setInterval(loadTrips, 10000);
    return () => clearInterval(interval);
  }, []);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short', 
      day: 'numeric',
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });
  };

  const formatDateTime = (timestamp: number) => {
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

  const calculateTripSummary = (trip: Trip) => {
    const totalDays = trip.schengenEntryDate && trip.schengenExitDate 
      ? calculateInclusiveCalendarDays(trip.schengenEntryDate, trip.schengenExitDate)
      : trip.schengenEntryDate 
        ? calculateInclusiveCalendarDays(trip.schengenEntryDate, Date.now())
        : 0;

    const allCountries = [...new Set(trip.records.map(record => record.country))];
    const countriesVisited = allCountries.filter(country => country !== 'Outside Schengen');
    const schengenEntries = trip.schengenEntryDate ? 1 : 0;
    const schengenExits = trip.schengenExitDate ? 1 : 0;
    const isActive = trip.records.length > 0 && trip.records[trip.records.length - 1].exitDate === null;

    return {
      totalDays,
      countriesVisited,
      schengenEntries,
      schengenExits,
      isActive
    };
  };


  const handleDeleteTrip = async (index: number) => {
    try {
      const tripToDelete = trips[index];
      if (!tripToDelete) return;
      
      // Get current trip history
      const history = await TripService.getTripHistory();
      
      // Remove the trip
      const updatedTrips = history.trips.filter(trip => trip.id !== tripToDelete.id);
      
      // Save updated history
      await TripService.saveTripHistory({ trips: updatedTrips });
      
      // Update local state
      setTrips(updatedTrips);
      
      console.log(`Deleted trip ${tripToDelete.id}`);
    } catch (error) {
      console.error('Error deleting trip:', error);
    }
  };

  const handleViewTripDetails = (trip: Trip) => {
    setSelectedTripForModal(trip);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedTripForModal(null);
  };

  const displayCountry = (country: string, isSchengen?: boolean) =>
    formatCountryDisplay(country, isSchengen, getCountryName(country, t));

  return (
    <View style={appStyles.container}>
      <StatusBar style={useStatusBarTheme()} />
      <ScrollView contentContainerStyle={appStyles.scrollContainer}>
        <TouchableOpacity style={appStyles.historyButton} onPress={onBack}>
          <Text style={appStyles.buttonText}>{t.back}</Text>
        </TouchableOpacity>
        <Text style={appStyles.title}>{t.tripHistory}</Text>
        
        {trips.length === 0 ? (
          <View style={appStyles.infoContainer}>
            <Text style={appStyles.infoText}>{t.noTripsYet}</Text>
          </View>
        ) : (
          trips.map((trip, index) => {
            const summary = calculateTripSummary(trip);
            
            return (
              <SwipeableRow
                key={trip.id}
                index={index}
                onDelete={handleDeleteTrip}
                onContentPress={() => {}} // Remove expand functionality
                disabled={summary.isActive} // Prevent swiping on active trips
              >
                <View style={[
                  tripHistoryStyles.tripCard,
                  summary.isActive && { borderColor: '#4CAF50', borderWidth: 2 }
                ]}>
                  {/* Trip Header */}
                  <View style={tripHistoryStyles.tripHeader}>
                    <Text style={tripHistoryStyles.tripTitle}>
                      {summary.isActive ? '🟢 ' : ''}{t.trip} {index + 1}
                      {summary.isActive ? ` (${t.active})` : ''}
                    </Text>
                    <View style={tripHistoryStyles.tripHeaderRight}>
                      <Text style={tripHistoryStyles.tripDuration}>
                        {summary.totalDays} {t.days}
                      </Text>
                    </View>
                  </View>

                  {/* Trip Dates */}
                  {trip.schengenEntryDate && (
                    <View style={tripHistoryStyles.tripDates}>
                      <Text style={tripHistoryStyles.tripDate}>
                        {t.started}: {formatDate(trip.schengenEntryDate)}
                      </Text>
                      {trip.schengenExitDate && (
                        <Text style={tripHistoryStyles.tripDate}>
                          {t.ended}: {formatDate(trip.schengenExitDate)}
                        </Text>
                      )}
                    </View>
                  )}

                  {/* Trip Stats */}
                  <View style={tripHistoryStyles.tripStats}>
                    <View style={tripHistoryStyles.tripStat}>
                      <Text style={tripHistoryStyles.tripStatNumber}>{summary.countriesVisited.length}</Text>
                      <Text style={tripHistoryStyles.tripStatLabel}>{t.countries}</Text>
                    </View>
                    <View style={tripHistoryStyles.tripStat}>
                      <Text style={tripHistoryStyles.tripStatNumber}>{summary.schengenEntries}</Text>
                      <Text style={tripHistoryStyles.tripStatLabel}>{t.entries}</Text>
                    </View>
                    <View style={tripHistoryStyles.tripStat}>
                      <Text style={tripHistoryStyles.tripStatNumber}>{summary.schengenExits}</Text>
                      <Text style={tripHistoryStyles.tripStatLabel}>{t.exits}</Text>
                    </View>
                  </View>

                  {/* Countries List */}
                  <View style={tripHistoryStyles.countriesContainer}>
                    <Text style={tripHistoryStyles.countriesTitle}>{t.countriesVisited}:</Text>
                    <Text style={tripHistoryStyles.countriesText}>
                      {summary.countriesVisited.map(country => displayCountry(country)).join(', ')}
                    </Text>
                  </View>

                  {/* Footer */}
                  <View style={tripHistoryStyles.tripCardFooter}>
                    <TouchableOpacity
                      style={{
                        backgroundColor: '#007AFF',
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        borderRadius: 6,
                        alignSelf: 'center',
                        marginBottom: 8
                      }}
                      onPress={() => handleViewTripDetails(trip)}
                    >
                      <Text style={{ color: 'white', fontSize: 12, fontWeight: '600' }}>
                        {t.viewFullDetails}
                      </Text>
                    </TouchableOpacity>
                    <Text style={tripHistoryStyles.tripCardTapHint}>
                      {t.swipeLeftToDelete}
                    </Text>
                  </View>
                </View>
              </SwipeableRow>
            );
          })
        )}
      </ScrollView>

      {/* Trip Details Modal */}
      <TripDetailsModal
        trip={selectedTripForModal}
        visible={modalVisible}
        onClose={handleCloseModal}
      />
    </View>
  );
};

export default TripHistoryScreen;
