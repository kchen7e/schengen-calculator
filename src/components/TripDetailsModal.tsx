import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';
import { getModalStyles, useThemedStyles } from '../styles';
import { generateTripSummary } from '../services/TripService';
import { formatTripDate, formatEventTimestamp, formatLocalTime } from '../services/DateUtils';
import type { TripDetailsModalProps, LocationEntry, LocationExit } from '../types';

interface EntryExitPair {
  entry: LocationEntry;
  exit: LocationExit | null;
  country: string;
}

const TripDetailsModal: React.FC<TripDetailsModalProps> = ({ trip, visible, onClose }) => {
  // Get themed styles that automatically update when system theme changes
  const modalStyles = useThemedStyles(getModalStyles);
  
  if (!trip) return null;

  // Process entry/exit pairs for display
  function processEntryExitPairs(): EntryExitPair[] {
    if (!trip.rawData || !trip.rawData.entries) return [];
    
    const entries = [...trip.rawData.entries].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    const exits = [...(trip.rawData.exits || [])].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    
    const pairs: EntryExitPair[] = [];
    
    entries.forEach((entry, index) => {
      // Find the corresponding exit for this entry
      const correspondingExit = exits.find(exit =>
        new Date(exit.timestamp).getTime() > new Date(entry.timestamp).getTime() &&
        !pairs.some(pair => pair.exit && pair.exit.timestamp === exit.timestamp)
      );
      
      pairs.push({
        entry: entry,
        exit: correspondingExit || null,
        country: entry.country || 'Unknown'
      });
    });
    
    return pairs;
  }

  const entryExitPairs = processEntryExitPairs();

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={modalStyles.modalOverlay}>
        <View style={modalStyles.modalContent}>
          <View style={modalStyles.modalHeader}>
            <Text style={modalStyles.modalTitle}>Trip Details</Text>
            <TouchableOpacity style={modalStyles.modalCloseButton} onPress={onClose}>
              <Text style={modalStyles.modalCloseText}>×</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={modalStyles.modalScrollView}>
            <View style={modalStyles.modalSection}>
              <Text style={modalStyles.modalSectionTitle}>Trip Overview</Text>
              <Text style={modalStyles.modalText}>
                Duration: {trip.totalDuration} days
              </Text>
              <Text style={modalStyles.modalText}>
                Start Date: {formatTripDate(trip.startDate)}
              </Text>
              <Text style={modalStyles.modalText}>
                End Date: {formatTripDate(trip.endDate)}
              </Text>
              <Text style={modalStyles.modalText}>
                Schengen Days: {trip.totalDaysInSchengen}
              </Text>
              <Text style={modalStyles.modalText}>
                Total Entries: {trip.entriesCount}
              </Text>
            </View>
            
            {trip.countriesVisited && trip.countriesVisited.length > 0 && (
              <View style={modalStyles.modalSection}>
                <Text style={modalStyles.modalSectionTitle}>Countries Visited</Text>
                <Text style={modalStyles.modalText}>
                  {trip.countriesVisited.join(', ')}
                </Text>
              </View>
            )}
            
            <View style={modalStyles.modalSection}>
              <Text style={modalStyles.modalSectionTitle}>Entry/Exit Log</Text>
              {entryExitPairs.length === 0 ? (
                <Text style={modalStyles.modalText}>No entry/exit data available</Text>
              ) : (
                entryExitPairs.map((pair, index) => (
                  <View key={index} style={modalStyles.entryExitRow}>
                    <View style={modalStyles.entryExitLeft}>
                      <Text style={modalStyles.entryExitDate}>
                        Entry: {formatLocalTime(pair.entry.timestamp)}
                      </Text>
                      <Text style={modalStyles.entryExitTime}>
                        {formatEventTimestamp(pair.entry.timestamp)}
                      </Text>
                    </View>
                    
                    <View style={modalStyles.entryExitCenter}>
                      <Text style={modalStyles.entryExitCountry}>
                        {pair.country}
                      </Text>
                    </View>
                    
                    <View style={modalStyles.entryExitRight}>
                      {pair.exit ? (
                        <>
                          <Text style={modalStyles.entryExitDate}>
                            Exit: {formatLocalTime(pair.exit.timestamp)}
                          </Text>
                          <Text style={modalStyles.entryExitTime}>
                            {formatEventTimestamp(pair.exit.timestamp)}
                          </Text>
                        </>
                      ) : (
                        <Text style={modalStyles.entryExitDate}>
                          Still in country
                        </Text>
                      )}
                    </View>
                  </View>
                ))
              )}
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default TripDetailsModal;
