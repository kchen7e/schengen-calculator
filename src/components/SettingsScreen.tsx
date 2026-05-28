import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  Modal
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { getAppStyles, useThemedStyles, useStatusBarTheme } from '../styles';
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
  const statusBarStyle = useStatusBarTheme();
  const { strings: t } = useTranslation();
  
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'auto',
    language: 'en'
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isLanguagePickerVisible, setIsLanguagePickerVisible] = useState(false);

  const LANGUAGE_OPTIONS: { value: LanguagePreference; label: string }[] = [
    { value: 'en', label: 'English' },
    { value: 'zh', label: '中文' },
    { value: 'hi', label: 'हिन्दी' },
    { value: 'tr', label: 'Türkçe' },
    { value: 'ar', label: 'العربية' }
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
      setIsLanguagePickerVisible(false);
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
        <StatusBar style={statusBarStyle} />
        <Text style={appStyles.title}>{t.loadingSettings}</Text>
      </View>
    );
  }

  return (
    <View style={appStyles.container}>
      <StatusBar style={statusBarStyle} />
      
      <ScrollView contentContainerStyle={appStyles.settingsScrollContainer}>
        <View style={appStyles.settingsContent}>
          <View style={appStyles.settingsHeader}>
            <TouchableOpacity 
              style={appStyles.settingsBackButton}
              onPress={onBack}
            >
              <Text style={appStyles.buttonText}>{t.back}</Text>
            </TouchableOpacity>
            <Text style={appStyles.title}>{t.settings}</Text>
          </View>

          <View style={appStyles.settingsSection}>
            <Text style={appStyles.settingsSectionTitle}>
              {t.theme}
            </Text>
            
            {THEME_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  appStyles.settingsOption,
                  settings.theme === option.value && appStyles.settingsOptionSelected
                ]}
                onPress={() => handleThemeChange(option.value)}
              >
                <View>
                  <Text style={[
                    appStyles.settingsOptionText,
                    settings.theme === option.value && appStyles.settingsOptionTextSelected
                  ]}>
                    {option.label}
                  </Text>
                  <Text style={[
                    appStyles.settingsOptionDescription,
                    settings.theme === option.value && appStyles.settingsOptionDescriptionSelected
                  ]}>
                    {option.description}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <View style={appStyles.settingsSection}>
            <Text style={appStyles.settingsSectionTitle}>
              {t.language}
            </Text>
            
            <TouchableOpacity
              style={appStyles.settingsPickerButton}
              onPress={() => setIsLanguagePickerVisible(true)}
            >
              <Text style={appStyles.settingsPickerButtonText}>
                {getSelectedLanguageLabel()}
              </Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>

      <Modal
        animationType="fade"
        transparent
        visible={isLanguagePickerVisible}
        onRequestClose={() => setIsLanguagePickerVisible(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={appStyles.modalBackdrop}
          onPress={() => setIsLanguagePickerVisible(false)}
        >
          <TouchableOpacity activeOpacity={1} style={appStyles.pickerModal}>
            <Text style={appStyles.pickerModalTitle}>{t.language}</Text>
            {LANGUAGE_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  appStyles.pickerOption,
                  settings.language === option.value && appStyles.pickerOptionSelected
                ]}
                onPress={() => handleLanguageChange(option.value)}
              >
                <Text style={[
                  appStyles.pickerOptionText,
                  settings.language === option.value && appStyles.pickerOptionTextSelected
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default SettingsScreen;
