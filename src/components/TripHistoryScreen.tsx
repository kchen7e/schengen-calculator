import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { getAppStyles, useThemedStyles, useSystemTheme, getTripHistoryStyles } from '../styles';
import { useTranslation } from '../hooks/useLanguage';
import { TripService } from '../services/TripService';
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
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });
  };

  const calculateTripSummary = (trip: Trip) => {
    const totalDays = trip.schengenEntryDate && trip.schengenExitDate 
      ? Math.ceil((trip.schengenExitDate - trip.schengenEntryDate) / (1000 * 60 * 60 * 24))
      : trip.schengenEntryDate 
        ? Math.ceil((Date.now() - trip.schengenEntryDate) / (1000 * 60 * 60 * 24))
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

  return (
    <View style={appStyles.container}>
      <StatusBar style={useSystemTheme()} />
      <ScrollView style={appStyles.scrollContainer}>
        <TouchableOpacity style={appStyles.historyButton} onPress={onBack}>
          <Text style={appStyles.buttonText}>{t.back}</Text>
        </TouchableOpacity>
        <Text style={appStyles.title}>{t.tripHistory}</Text>
        
        {trips.length === 0 ? (
          <View style={appStyles.infoContainer}>
            <Text style={appStyles.infoText}>No trips yet</Text>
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
                      {summary.isActive ? '🟢 ' : ''}Trip {index + 1}
                      {summary.isActive ? ' (Active)' : ''}
                    </Text>
                    <View style={tripHistoryStyles.tripHeaderRight}>
                      <Text style={tripHistoryStyles.tripDuration}>
                        {summary.totalDays} {summary.totalDays === 1 ? 'day' : 'days'}
                      </Text>
                    </View>
                  </View>

                  {/* Trip Dates */}
                  {trip.schengenEntryDate && (
                    <View style={tripHistoryStyles.tripDates}>
                      <Text style={tripHistoryStyles.tripDate}>
                        Started: {formatDate(trip.schengenEntryDate)}
                      </Text>
                      {trip.schengenExitDate && (
                        <Text style={tripHistoryStyles.tripDate}>
                          Ended: {formatDate(trip.schengenExitDate)}
                        </Text>
                      )}
                    </View>
                  )}

                  {/* Trip Stats */}
                  <View style={tripHistoryStyles.tripStats}>
                    <View style={tripHistoryStyles.tripStat}>
                      <Text style={tripHistoryStyles.tripStatNumber}>{summary.countriesVisited.length}</Text>
                      <Text style={tripHistoryStyles.tripStatLabel}>Countries</Text>
                    </View>
                    <View style={tripHistoryStyles.tripStat}>
                      <Text style={tripHistoryStyles.tripStatNumber}>{summary.schengenEntries}</Text>
                      <Text style={tripHistoryStyles.tripStatLabel}>Entries</Text>
                    </View>
                    <View style={tripHistoryStyles.tripStat}>
                      <Text style={tripHistoryStyles.tripStatNumber}>{summary.schengenExits}</Text>
                      <Text style={tripHistoryStyles.tripStatLabel}>Exits</Text>
                    </View>
                  </View>

                  {/* Countries List */}
                  <View style={tripHistoryStyles.countriesContainer}>
                    <Text style={tripHistoryStyles.countriesTitle}>Countries Visited:</Text>
                    <Text style={tripHistoryStyles.countriesText}>
                      {summary.countriesVisited.join(', ')}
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
                        View Full Details
                      </Text>
                    </TouchableOpacity>
                    <Text style={tripHistoryStyles.tripCardTapHint}>
                      Swipe left to delete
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
