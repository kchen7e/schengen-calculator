import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { getModalStyles, useThemedStyles } from '../styles';
import type { TripDetailsModalProps } from '../types';

const TripDetailsModal: React.FC<TripDetailsModalProps> = ({ trip, visible, onClose }) => {
  // Get themed styles that automatically update when system theme changes
  const modalStyles = useThemedStyles(getModalStyles);
  
  if (!trip) return null;

  const formatDateTime = (timestamp: number): string => {
    return new Date(timestamp).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });
  };

  const formatCompactDateTime = (timestamp: number): string => {
    const date = new Date(timestamp);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${day}${month} ${hours}:${minutes}`;
  };

  const formatDate = (timestamp: number): string => {
    return new Date(timestamp).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short', 
      day: 'numeric',
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });
  };

  const calculateTripDuration = (): number => {
    if (trip.schengenEntryDate && trip.schengenExitDate) {
      return Math.ceil((trip.schengenExitDate - trip.schengenEntryDate) / (1000 * 60 * 60 * 24));
    } else if (trip.schengenEntryDate) {
      return Math.ceil((Date.now() - trip.schengenEntryDate) / (1000 * 60 * 60 * 24));
    }
    return 0;
  };

  const calculateTripSummary = () => {
    const allCountries = [...new Set(trip.records.map(record => record.country))];
    const countriesVisited = allCountries.filter(country => country !== 'Outside Schengen');
    const schengenEntries = trip.schengenEntryDate ? 1 : 0;
    const schengenExits = trip.schengenExitDate ? 1 : 0;
    const isActive = trip.records.length > 0 && trip.records[trip.records.length - 1].exitDate === null;
    const totalDays = calculateTripDuration();

    return {
      totalDays,
      countriesVisited,
      schengenEntries,
      schengenExits,
      isActive
    };
  };

  const calculateRecordDuration = (record: any): number => {
    const exitTime = record.exitDate || Date.now();
    return Math.ceil((exitTime - record.entryDate) / (1000 * 60 * 60 * 24));
  };

  const summary = calculateTripSummary();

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
            <Text style={modalStyles.modalTitle}>
              Trip Details {summary.isActive ? '🟢' : ''}
            </Text>
            <TouchableOpacity style={modalStyles.modalCloseButton} onPress={onClose}>
              <Text style={modalStyles.modalCloseText}>×</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={modalStyles.modalScrollView}>
            <View style={modalStyles.modalSection}>
              <Text style={modalStyles.modalSectionTitle}>Trip Overview</Text>
              <Text style={modalStyles.modalText}>
                Duration: {summary.totalDays} {summary.totalDays === 1 ? 'day' : 'days'}
              </Text>
              {trip.schengenEntryDate && (
                <Text style={modalStyles.modalText}>
                  Start Date: {formatDate(trip.schengenEntryDate)}
                </Text>
              )}
              {trip.schengenExitDate && (
                <Text style={modalStyles.modalText}>
                  End Date: {formatDate(trip.schengenExitDate)}
                </Text>
              )}
              {summary.isActive && (
                <Text style={modalStyles.modalText}>
                  Status: 🟢 Active (Ongoing)
                </Text>
              )}
              <Text style={modalStyles.modalText}>
                Total Entries: {summary.schengenEntries}
              </Text>
              <Text style={modalStyles.modalText}>
                Total Exits: {summary.schengenExits}
              </Text>
              <Text style={modalStyles.modalText}>
                Countries Visited: {summary.countriesVisited.length}
              </Text>
            </View>
            
            {summary.countriesVisited.length > 0 && (
              <View style={modalStyles.modalSection}>
                <Text style={modalStyles.modalSectionTitle}>Countries Visited</Text>
                <Text style={modalStyles.modalText}>
                  {summary.countriesVisited.join(', ')}
                </Text>
              </View>
            )}
            
            <View style={modalStyles.modalSection}>
              <Text style={modalStyles.modalSectionTitle}>Country Records</Text>
              {trip.records.length === 0 ? (
                <Text style={modalStyles.modalText}>No country records yet</Text>
              ) : (
                trip.records
                  .map((record, index) => (
                    <View key={index} style={{
                      flexDirection: 'row',
                      backgroundColor: '#ffffff',
                      borderRadius: 8,
                      padding: 12,
                      marginBottom: 8,
                      borderWidth: 1,
                      borderColor: '#e0e0e0'
                    }}>
                      {/* Left Box - Entry */}
                      <View style={{
                        flex: 1,
                        alignItems: 'flex-start',
                        paddingVertical: 8,
                        paddingLeft: 8
                      }}>
                        <Text style={{
                          fontSize: 12,
                          fontWeight: 'bold',
                          color: '#666',
                          marginBottom: 4
                        }}>
                          Entry
                        </Text>
                        <Text style={{
                          fontSize: 11,
                          color: '#333'
                        }}>
                          {formatCompactDateTime(record.entryDate)}
                        </Text>
                      </View>
                      
                      {/* Middle Box - Country */}
                      <View style={{
                        flex: 1,
                        alignItems: 'center',
                        paddingVertical: 8,
                        borderLeftWidth: 1,
                        borderRightWidth: 1,
                        borderColor: '#e0e0e0'
                      }}>
                        <Text style={{
                          fontSize: 13,
                          fontWeight: '600',
                          color: '#333',
                          textAlign: 'center',
                          marginBottom: 4
                        }}>
                          {record.country} {record.isSchengen ? '🇪🇺' : '🌍'}
                        </Text>
                        <Text style={{
                          fontSize: 11,
                          color: '#666',
                          textAlign: 'center'
                        }}>
                          {calculateRecordDuration(record)} days
                        </Text>
                      </View>
                      
                      {/* Right Box - Exit */}
                      <View style={{
                        flex: 1,
                        alignItems: 'flex-end',
                        paddingVertical: 8,
                        paddingRight: 8
                      }}>
                        <Text style={{
                          fontSize: 12,
                          fontWeight: 'bold',
                          color: '#666',
                          marginBottom: 4
                        }}>
                          Exit
                        </Text>
                        {record.exitDate ? (
                          <Text style={{
                            fontSize: 11,
                            color: '#333'
                          }}>
                            {formatCompactDateTime(record.exitDate)}
                          </Text>
                        ) : (
                          <Text style={{
                            fontSize: 11,
                            color: '#4CAF50',
                            fontWeight: 'bold'
                          }}>
                            Current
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
