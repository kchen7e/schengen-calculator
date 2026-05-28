import { useState, useEffect } from 'react';
import { getDefaultLanguagePreference, getSettings, subscribeToSettingsChanges } from '../services/SettingsService';
import { getLanguageStrings, type LanguageStrings, type LanguagePreference } from '../data/languageData';

/**
 * Hook to get language strings based on current settings
 * Automatically updates when language settings change
 */
export function useLanguageStrings(): LanguageStrings {
  const [strings, setStrings] = useState<LanguageStrings>(() => getLanguageStrings(getDefaultLanguagePreference()));

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const settings = await getSettings();
        setStrings(getLanguageStrings(settings.language));
      } catch (error) {
        console.error('Error loading language preference:', error);
        setStrings(getLanguageStrings('en')); // fallback to English
      }
    };

    loadLanguage();

    // Subscribe to settings changes
    const unsubscribe = subscribeToSettingsChanges((settings) => {
      setStrings(getLanguageStrings(settings.language));
    });

    return unsubscribe;
  }, []);

  return strings;
}

/**
 * Hook to get the current language preference
 */
export function useCurrentLanguage(): LanguagePreference {
  const [language, setLanguage] = useState<LanguagePreference>(() => getDefaultLanguagePreference());

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const settings = await getSettings();
        setLanguage(settings.language);
      } catch (error) {
        console.error('Error loading language preference:', error);
        setLanguage('en'); // fallback to English
      }
    };

    loadLanguage();

    // Subscribe to settings changes
    const unsubscribe = subscribeToSettingsChanges((settings) => {
      setLanguage(settings.language);
    });

    return unsubscribe;
  }, []);

  return language;
}

/**
 * Hook that provides both language strings and a function to get specific translations
 * This is the recommended hook for most use cases
 */
export function useTranslation(): {
  strings: LanguageStrings;
  t: (key: Exclude<keyof LanguageStrings, 'countryNames'>) => string;
  language: LanguagePreference;
} {
  const strings = useLanguageStrings();
  const language = useCurrentLanguage();

  const t = (key: Exclude<keyof LanguageStrings, 'countryNames'>): string => {
    return strings[key] || getLanguageStrings('en')[key] || key;
  };

  return { strings, t, language };
}
