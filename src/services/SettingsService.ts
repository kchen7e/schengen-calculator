import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemePreference = 'auto' | 'light' | 'dark';
export type LanguagePreference = 'en' | 'es' | 'fr' | 'de' | 'it';

export interface AppSettings {
  theme: ThemePreference;
  language: LanguagePreference;
}

const SETTINGS_KEY = 'app_settings';

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'auto',
  language: 'en'
};

// Settings change listeners
type SettingsChangeListener = (settings: AppSettings) => void;
const listeners: SettingsChangeListener[] = [];

export const getSettings = async (): Promise<AppSettings> => {
  try {
    const settingsJson = await AsyncStorage.getItem(SETTINGS_KEY);
    if (settingsJson) {
      const settings = JSON.parse(settingsJson) as AppSettings;
      // Ensure all required fields exist with defaults
      return {
        theme: settings.theme || DEFAULT_SETTINGS.theme,
        language: settings.language || DEFAULT_SETTINGS.language
      };
    }
    return DEFAULT_SETTINGS;
  } catch (error) {
    console.error('Error loading settings:', error);
    return DEFAULT_SETTINGS;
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
