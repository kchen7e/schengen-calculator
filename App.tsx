import React, { useState } from 'react';
// Import components
import MainScreen from './src/components/MainScreen';
import TripHistoryScreen from './src/components/TripHistoryScreen';
import SettingsScreen from './src/components/SettingsScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'main' | 'history' | 'settings'>('main');

  const handleViewTripHistory = () => {
    setCurrentScreen('history');
  };

  const handleViewSettings = () => {
    setCurrentScreen('settings');
  };

  const handleBackToMain = () => {
    setCurrentScreen('main');
  };

  return (
    <>
      {currentScreen === 'main' && (
        <MainScreen 
          onViewTripHistory={handleViewTripHistory}
          onViewSettings={handleViewSettings}
        />
      )}
      
      {currentScreen === 'history' && (
        <TripHistoryScreen 
          onBack={handleBackToMain}
        />
      )}
      
      {currentScreen === 'settings' && (
        <SettingsScreen 
          onBack={handleBackToMain}
        />
      )}
    </>
  );
}
