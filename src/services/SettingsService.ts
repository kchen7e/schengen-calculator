import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';

export type ThemePreference = 'auto' | 'light' | 'dark';
export type LanguagePreference = 'en' | 'zh' | 'hi' | 'tr' | 'ar';

export interface AppSettings {
  theme: ThemePreference;
  language: LanguagePreference;
}

const SETTINGS_KEY = 'app_settings';

const isLanguagePreference = (language: unknown): language is LanguagePreference => {
  return language === 'en' || language === 'zh' || language === 'hi' || language === 'tr' || language === 'ar';
};

export const getDefaultLanguagePreference = (): LanguagePreference => {
  try {
    const languageCode = getLocales()[0]?.languageCode?.toLowerCase();
    return isLanguagePreference(languageCode) ? languageCode : 'en';
  } catch (error) {
    console.warn('Failed to detect system language:', error);
    return 'en';
  }
};

const getDefaultSettings = (): AppSettings => ({
  theme: 'auto',
  language: getDefaultLanguagePreference(),
});

// Settings change listeners
type SettingsChangeListener = (settings: AppSettings) => void;
const listeners: SettingsChangeListener[] = [];

export const getSettings = async (): Promise<AppSettings> => {
  try {
    const defaultSettings = getDefaultSettings();
    const settingsJson = await AsyncStorage.getItem(SETTINGS_KEY);
    if (settingsJson) {
      const settings = JSON.parse(settingsJson) as AppSettings;
      // Ensure all required fields exist with defaults
      return {
        theme: settings.theme || defaultSettings.theme,
        language: isLanguagePreference(settings.language) ? settings.language : defaultSettings.language
      };
    }
    return defaultSettings;
  } catch (error) {
    console.error('Error loading settings:', error);
    return getDefaultSettings();
  }
};

export const saveSettings = async (settings: AppSettings): Promise<void> => {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    // Notify all listeners about the settings change
    listeners.forEach(listener => listener(settings));
  } catch (error) {
    console.error('Error saving settings:', error);
    throw error;
  }
};

export const updateThemePreference = async (theme: ThemePreference): Promise<void> => {
  try {
    const currentSettings = await getSettings();
    const newSettings = { ...currentSettings, theme };
    await saveSettings(newSettings);
  } catch (error) {
    console.error('Error updating theme preference:', error);
    throw error;
  }
};

export const updateLanguagePreference = async (language: LanguagePreference): Promise<void> => {
  try {
    const currentSettings = await getSettings();
    const newSettings = { ...currentSettings, language };
    await saveSettings(newSettings);
  } catch (error) {
    console.error('Error updating language preference:', error);
    throw error;
  }
};

export function subscribeToSettingsChanges(listener: SettingsChangeListener): () => void {
  listeners.push(listener);
  
  // Return unsubscribe function
  return () => {
    const index = listeners.indexOf(listener);
    if (index > -1) {
      listeners.splice(index, 1);
    }
  };
}
