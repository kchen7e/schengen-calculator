import { getDefaultLanguagePreference, getSettings } from '../services/SettingsService';
import { getLanguageStrings, t, type LanguageStrings, type LanguagePreference } from '../data/languageData';

class LanguageService {
  private currentLanguage: LanguagePreference = getDefaultLanguagePreference();
  private strings: LanguageStrings = getLanguageStrings(this.currentLanguage);
  private listeners: Array<(strings: LanguageStrings) => void> = [];

  async initialize(): Promise<void> {
    try {
      const settings = await getSettings();
      this.setLanguage(settings.language);
    } catch (error) {
      console.error('Error initializing language service:', error);
      this.setLanguage('en'); // fallback to English
    }
  }

  setLanguage(language: LanguagePreference): void {
    this.currentLanguage = language;
    this.strings = getLanguageStrings(language);
    this.notifyListeners();
  }

  getCurrentLanguage(): LanguagePreference {
    return this.currentLanguage;
  }

  getStrings(): LanguageStrings {
    return this.strings;
  }

  // Get a specific translated string
  getString(key: Exclude<keyof LanguageStrings, 'countryNames'>): string {
    return t(key, this.currentLanguage);
  }

  // Subscribe to language changes
  subscribe(listener: (strings: LanguageStrings) => void): () => void {
    this.listeners.push(listener);
    
    // Return unsubscribe function
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener(this.strings));
  }
}

// Create singleton instance
export const languageService = new LanguageService();

// Initialize on module load
languageService.initialize();

export default languageService;
