# Language System Documentation

This document explains how the internationalization (i18n) system works in the Schengen Calculator app, similar to how `schengenData.ts` provides geographical data.

## Overview

The language system provides:
- **Complete UI translation** for 5 languages: English, Spanish, French, German, and Italian
- **Dynamic language switching** without app restart
- **Automatic updates** when language settings change
- **Type-safe translations** with TypeScript support
- **Consistent fallback** to English if translations are missing

## Core Files

### 1. Language Data (`src/data/languageData.ts`)
Contains all translations organized by language, similar to how `schengenData.ts` contains country polygons.

```typescript
export const LANGUAGE_DATA: Record<LanguagePreference, LanguageStrings> = {
  en: { appName: 'Schengen Calculator', ... },
  es: { appName: 'Calculadora Schengen', ... },
  fr: { appName: 'Calculatrice Schengen', ... },
  // etc...
};
```

### 2. Language Hook (`src/hooks/useLanguage.ts`)
Provides React hooks for components to access translations:

```typescript
export function useTranslation(): {
  strings: LanguageStrings;
  t: (key: keyof LanguageStrings) => string;
  language: LanguagePreference;
}
```

### 3. Settings Integration (`src/services/SettingsService.ts`)
Extended to support language preferences with automatic notification of changes.

## Usage Examples

### Basic Component Translation

```typescript
import { useTranslation } from '../hooks/useLanguage';

const MyComponent = () => {
  const { strings: t } = useTranslation();
  
  return (
    <View>
      <Text>{t.appName}</Text>
      <Button title={t.startTracking} />
    </View>
  );
};
```

### Alert Messages

```typescript
// Instead of:
Alert.alert('Error', 'Failed to start tracking');

// Use:
Alert.alert(t.error, t.failedToStartTracking);
```

### Conditional Text

```typescript
<Text>
  {t.status}: {isTracking ? t.activeTracking : t.inactive}
</Text>
```

## Available Languages

| Code | Language | Native Name |
|------|----------|-------------|
| `en` | English | English |
| `es` | Spanish | Español |
| `fr` | French | Français |
| `de` | German | Deutsch |
| `it` | Italian | Italiano |

## Translation Categories

The language system covers all UI elements:

### Navigation & Common
- Back, Cancel, Confirm, Delete, Save, Settings
- Error, Success, Loading, Unknown

### Main Screen
- App title, status indicators, button labels
- Statistics labels (Days Used, Days Left, Entries, Exits)

### Trip History
- History navigation, empty states
- Trip details, statistics

### Settings
- Theme options (Auto, Light, Dark)
- Language options
- Help text

### Alert Messages
- Permission requests
- Tracking start/stop confirmations
- Error messages for all operations

## How It Works

### 1. Settings Storage
Language preference is stored in AsyncStorage alongside theme preference:

```typescript
interface AppSettings {
  theme: ThemePreference;
  language: LanguagePreference;
}
```

### 2. Automatic Updates
Components automatically re-render when language changes using the listener system:

```typescript
// In SettingsService.ts
const listeners: SettingsChangeListener[] = [];

export async function saveSettings(settings: AppSettings): Promise<void> {
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  listeners.forEach(listener => listener(settings)); // Notify all components
}
```

### 3. Type Safety
All translation keys are type-checked at compile time:

```typescript
interface LanguageStrings {
  appName: string;
  startTracking: string;
  // ... all other keys
}
```

## Adding New Translations

### 1. Add New Language to Types
```typescript
export type LanguagePreference = 'en' | 'es' | 'fr' | 'de' | 'it' | 'pt'; // Add 'pt'
```

### 2. Add Translation Data
```typescript
export const LANGUAGE_DATA: Record<LanguagePreference, LanguageStrings> = {
  // ... existing languages
  pt: {
    appName: 'Calculadora Schengen',
    startTracking: 'Iniciar Rastreamento',
    // ... all other translations
  }
};
```

### 3. Update Settings Screen
```typescript
const LANGUAGE_OPTIONS: { value: LanguagePreference; label: string }[] = [
  // ... existing options
  { value: 'pt', label: 'Português' }
];
```

## Adding New Translatable Text

### 1. Add to Interface
```typescript
interface LanguageStrings {
  // ... existing keys
  newFeatureTitle: string;
  newFeatureDescription: string;
}
```

### 2. Add to All Languages
```typescript
export const LANGUAGE_DATA = {
  en: {
    // ... existing translations
    newFeatureTitle: 'New Feature',
    newFeatureDescription: 'This is a new feature description',
  },
  es: {
    // ... existing translations
    newFeatureTitle: 'Nueva Característica',
    newFeatureDescription: 'Esta es una descripción de nueva característica',
  },
  // ... repeat for all languages
};
```

### 3. Use in Components
```typescript
<Text style={styles.title}>{t.newFeatureTitle}</Text>
<Text style={styles.description}>{t.newFeatureDescription}</Text>
```

## Integration with Existing Components

### MainScreen.tsx
- Fully integrated with translations for all UI elements
- Demonstrates proper Alert message translation
- Shows conditional text translation

### TripHistoryScreen.tsx
- All labels and messages translated
- Empty state messages in user's language

### SettingsScreen.tsx
- Theme option labels translated
- Info text translated
- Error messages translated

### SwipeableRow.tsx
- Delete button translated

## Best Practices

### 1. Use Descriptive Keys
```typescript
// Good
failedToStartTracking: string;

// Avoid
error1: string;
```

### 2. Keep Related Strings Together
```typescript
// Group by feature/screen
interface LanguageStrings {
  // Main Screen
  startTracking: string;
  stopTracking: string;
  
  // Trip History
  tripHistory: string;
  noTripHistoryYet: string;
}
```

### 3. Provide Context in Translations
```typescript
// Include context that might affect translation
en: {
  daysUntilPeriodEnds: 'Days until 180-day period ends', // Specific context
  tripSavedToHistory: 'Your trip has been saved to history', // Clear action result
}
```

### 4. Handle Pluralization
For languages with complex plural rules, consider using libraries like `react-i18next` for advanced pluralization, or create separate keys:

```typescript
interface LanguageStrings {
  daysSingular: string;   // "day"
  daysPlural: string;     // "days"
}
```

## Performance Considerations

- **Lazy Loading**: All translations are loaded at startup (acceptable for small app)
- **Memory Usage**: ~50KB for all languages (minimal impact)
- **Re-renders**: Only affected components re-render when language changes
- **Type Checking**: Zero runtime cost for type safety

## Testing Language Changes

1. Open Settings screen
2. Change language from dropdown
3. Verify all UI elements update immediately
4. Check Alert messages by triggering various actions
5. Test with different system themes to ensure compatibility

## Fallback Strategy

The system provides multiple levels of fallback:

1. **Requested Language**: Use the selected language if available
2. **English Fallback**: Use English translation if key missing in selected language
3. **Key Fallback**: Display the raw key if no translation found

```typescript
const t = (key: keyof LanguageStrings): string => {
  return strings[key] || getLanguageStrings('en')[key] || key;
};
```

This ensures the app never displays undefined or breaks due to missing translations.
