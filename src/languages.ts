// Main language exports
export * from './data/languageData';
export { useTranslation, useCurrentLanguage } from './hooks/useLanguage';
export { default as languageService } from './services/LanguageService';

// Re-export existing functionality
export * from './services/SettingsService';
export * from './types';
