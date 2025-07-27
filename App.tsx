import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';

// Import components
import MainScreen from './src/components/MainScreen';
import TripHistoryScreen from './src/components/TripHistoryScreen';
import TripDetailsModal from './src/components/TripDetailsModal';
import SettingsScreen from './src/components/SettingsScreen';

// Import types
import type { TripSummary } from './src/types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'main' | 'history' | 'settings'>('main');
  const [selectedTrip, setSelectedTrip] = useState<TripSummary | null>(null);
  const [showTripDetails, setShowTripDetails] = useState<boolean>(false);
  const [mainScreenKey, setMainScreenKey] = useState<number>(0);

  const handleViewTripHistory = () => {
    setCurrentScreen('history');
  };

  const handleViewSettings = () => {
    setCurrentScreen('settings');
  };

  const handleBackToMain = () => {
    setCurrentScreen('main');
    // Force MainScreen to refresh by changing its key
    setMainScreenKey(prev => prev + 1);
  };

  const handleTripPress = (trip: TripSummary) => {
    setSelectedTrip(trip);
    setShowTripDetails(true);
  };

  const handleCloseTripDetails = () => {
    setShowTripDetails(false);
    setSelectedTrip(null);
  };

  return (
    <>
      <StatusBar style="auto" />
      
      {currentScreen === 'main' && (
        <MainScreen 
          key={mainScreenKey}
          onViewTripHistory={handleViewTripHistory}
          onViewSettings={handleViewSettings}
        />
      )}
      
      {currentScreen === 'history' && (
        <TripHistoryScreen 
          onBack={handleBackToMain}
          onTripPress={handleTripPress}
        />
      )}
      
      {currentScreen === 'settings' && (
        <SettingsScreen 
          onBack={handleBackToMain}
        />
      )}

      <TripDetailsModal
        trip={selectedTrip}
        visible={showTripDetails}
        onClose={handleCloseTripDetails}
      />
    </>
  );
}
