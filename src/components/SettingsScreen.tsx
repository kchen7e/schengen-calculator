import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { getAppStyles, useThemedStyles } from '../styles';
import { useTranslation } from '../hooks/useLanguage';
import { 
  getSettings, 
  saveSettings, 
  type AppSettings, 
  type ThemePreference, 
  type LanguagePreference 
} from '../services/SettingsService';

interface SettingsScreenProps {
  onBack: () => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ onBack }) => {
  const appStyles = useThemedStyles(getAppStyles);
  const { strings: t } = useTranslation();
  
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'auto',
    language: 'en'
  });
  const [isLoading, setIsLoading] = useState(true);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  const LANGUAGE_OPTIONS: { value: LanguagePreference; label: string }[] = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Español' },
    { value: 'fr', label: 'Français' },
    { value: 'de', label: 'Deutsch' },
    { value: 'it', label: 'Italiano' }
  ];

  const THEME_OPTIONS: { value: ThemePreference; label: string; description: string }[] = [
    { value: 'auto', label: t.auto, description: t.followSystemTheme },
    { value: 'light', label: t.light, description: t.alwaysUseLightTheme },
    { value: 'dark', label: t.dark, description: t.alwaysUseDarkTheme }
  ];

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async (): Promise<void> => {
    try {
      const savedSettings = await getSettings();
      setSettings(savedSettings);
    } catch (error) {
      console.error('Error loading settings:', error);
      Alert.alert(t.error, t.failedToLoadSettings);
    } finally {
      setIsLoading(false);
    }
  };

  const handleThemeChange = async (theme: ThemePreference): Promise<void> => {
    try {
      const newSettings = { ...settings, theme };
      await saveSettings(newSettings);
      setSettings(newSettings);
    } catch (error) {
      console.error('Error saving theme preference:', error);
      Alert.alert(t.error, t.failedToSaveThemePreference);
    }
  };

  const handleLanguageChange = async (language: LanguagePreference): Promise<void> => {
    try {
      const newSettings = { ...settings, language };
      await saveSettings(newSettings);
      setSettings(newSettings);
      setShowLanguageDropdown(false);
    } catch (error) {
      console.error('Error saving language preference:', error);
      Alert.alert(t.error, t.failedToSaveLanguagePreference);
    }
  };

  const getSelectedLanguageLabel = (): string => {
    const option = LANGUAGE_OPTIONS.find(opt => opt.value === settings.language);
    return option?.label || 'English';
  };

  if (isLoading) {
    return (
      <View style={[appStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <StatusBar style="auto" />
        <Text style={appStyles.title}>{t.loadingSettings}</Text>
      </View>
    );
  }

  return (
    <View style={appStyles.container}>
      <StatusBar style="auto" />
      
      <ScrollView contentContainerStyle={appStyles.scrollContainer}>
        {/* Header */}
        <View style={appStyles.statusContainer}>
          <TouchableOpacity 
            style={[appStyles.historyButton, { marginBottom: 20 }]}
            onPress={onBack}
          >
            <Text style={appStyles.buttonText}>{t.back}</Text>
          </TouchableOpacity>
          <Text style={appStyles.title}>{t.settings}</Text>
        </View>

        {/* Theme Section */}
        <View style={[appStyles.statBox, { marginBottom: 30 }]}>
          <Text style={[appStyles.statLabel, { fontSize: 18, fontWeight: 'bold', marginBottom: 15 }]}>
            {t.theme}
          </Text>
          
          {THEME_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                appStyles.historyButton,
                {
                  backgroundColor: settings.theme === option.value 
                    ? appStyles.startButton.backgroundColor 
                    : appStyles.historyButton.backgroundColor,
                  marginBottom: 10,
                  paddingVertical: 15
                }
              ]}
              onPress={() => handleThemeChange(option.value)}
            >
              <View>
                <Text style={[
                  appStyles.buttonText,
                  { fontWeight: settings.theme === option.value ? 'bold' : 'normal' }
                ]}>
                  {option.label}
                </Text>
                <Text style={[
                  appStyles.buttonText,
                  { fontSize: 12, opacity: 0.8, marginTop: 2 }
                ]}>
                  {option.description}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Language Section */}
        <View style={[appStyles.statBox, { marginBottom: 30 }]}>
          <Text style={[appStyles.statLabel, { fontSize: 18, fontWeight: 'bold', marginBottom: 15 }]}>
            {t.language}
          </Text>
          
          <TouchableOpacity
            style={[appStyles.historyButton, { paddingVertical: 15 }]}
            onPress={() => setShowLanguageDropdown(!showLanguageDropdown)}
          >
            <Text style={appStyles.buttonText}>
              {getSelectedLanguageLabel()} {showLanguageDropdown ? '▲' : '▼'}
            </Text>
          </TouchableOpacity>
          
          {showLanguageDropdown && (
            <View style={{ marginTop: 10 }}>
              {LANGUAGE_OPTIONS.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    appStyles.historyButton,
                    {
                      backgroundColor: settings.language === option.value 
                        ? appStyles.startButton.backgroundColor 
                        : appStyles.historyButton.backgroundColor,
                      marginBottom: 5,
                      paddingVertical: 12
                    }
                  ]}
                  onPress={() => handleLanguageChange(option.value)}
                >
                  <Text style={[
                    appStyles.buttonText,
                    { fontWeight: settings.language === option.value ? 'bold' : 'normal' }
                  ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Info Section */}
        <View style={appStyles.infoContainer}>
          <Text style={appStyles.infoText}>
            {t.settingsAutomaticallySaved}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default SettingsScreen;
