import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { getModalStyles, useThemedStyles } from '../styles';
import { formatCountryDisplay } from '../data/schengenData';
import { useTranslation } from '../hooks/useLanguage';
import { getCountryName } from '../data/languageData';
import { calculateInclusiveCalendarDays } from '../services/SchengenRuleCalculator';
import type { TripDetailsModalProps } from '../types';

const TripDetailsModal: React.FC<TripDetailsModalProps> = ({ trip, visible, onClose }) => {
  // Get themed styles that automatically update when system theme changes
  const modalStyles = useThemedStyles(getModalStyles);
  const { strings: t } = useTranslation();
  
  if (!trip) return null;

  const formatCompactDateTime = (timestamp: number): string => {
    const date = new Date(timestamp);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleDateString(undefined, { month: 'short' }).toUpperCase();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${day}${month} ${hours}:${minutes}`;
  };

  const calculateRecordDuration = (record: any): number => {
    const exitTime = record.exitDate || Date.now();
    return calculateInclusiveCalendarDays(record.entryDate, exitTime);
  };

  const allCountries = [...new Set(trip.records.map(record => record.country))];
  const countriesVisited = allCountries.filter(country => country !== 'Outside Schengen');
  const isActive = trip.records.length > 0 && trip.records[trip.records.length - 1].exitDate === null;

  const displayCountry = (country: string, isSchengen?: boolean) =>
    formatCountryDisplay(country, isSchengen, getCountryName(country, t));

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
              {t.tripDetails} {isActive ? '🟢' : ''}
            </Text>
            <TouchableOpacity style={modalStyles.modalCloseButton} onPress={onClose}>
              <Text style={modalStyles.modalCloseText}>×</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={modalStyles.modalScrollView}>
            {countriesVisited.length > 0 && (
              <View style={modalStyles.modalSection}>
                <Text style={modalStyles.modalSectionTitle}>{t.countriesVisited}</Text>
                <Text style={modalStyles.modalText}>
                  {countriesVisited.map(country => displayCountry(country)).join(', ')}
                </Text>
              </View>
            )}

            <View style={modalStyles.modalSection}>
              <Text style={modalStyles.modalSectionTitle}>{t.countryRecords}</Text>
              {trip.records.length === 0 ? (
                <Text style={modalStyles.modalText}>{t.noCountryRecordsYet}</Text>
              ) : (
                trip.records
                  .map((record, index) => (
                    <View key={index} style={modalStyles.entryExitRow}>
                      {/* Left Box - Entry */}
                      <View style={modalStyles.entryExitLeft}>
                        <Text style={modalStyles.entryExitDate}>
                          {t.entry}
                        </Text>
                        <Text style={modalStyles.entryExitTime}>
                          {formatCompactDateTime(record.entryDate)}
                        </Text>
                      </View>
                      
                      {/* Middle Box - Country */}
                      <View style={modalStyles.entryExitCenter}>
                        <Text style={modalStyles.entryExitCountry}>
                          {displayCountry(record.country, record.isSchengen)}
                        </Text>
                        <Text style={modalStyles.entryExitTime}>
                          {calculateRecordDuration(record)} {t.days}
                        </Text>
                      </View>
                      
                      {/* Right Box - Exit */}
                      <View style={modalStyles.entryExitRight}>
                        <Text style={modalStyles.entryExitDate}>
                          {t.exit}
                        </Text>
                        {record.exitDate ? (
                          <Text style={modalStyles.entryExitTime}>
                            {formatCompactDateTime(record.exitDate)}
                          </Text>
                        ) : (
                          <Text style={modalStyles.entryExitDateUnknown}>
                            {t.current}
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
