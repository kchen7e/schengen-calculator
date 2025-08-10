// STRICT STRUCTURE: SINGLE HISTORY LIST → TRIPS → COUNTRIES

// Country record: entry date, exit date, is in schengen area
export interface CountryRecord {
  country: string;
  entryDate: number; // epoch timestamp
  exitDate: number | null; // epoch timestamp, null if still there
  isSchengen: boolean;
}

// Trip: with schengen entry/exit dates and country records
export interface Trip {
  id: string;
  schengenEntryDate: number | null; // first Schengen entry date
  schengenExitDate: number | null; // last Schengen exit date
  records: CountryRecord[]; // list of country visits
}

// History: single list of trips
export interface TripHistory {
  trips: Trip[];
}

// Component props
export interface MainScreenProps {
  onViewTripHistory: () => void;
  onViewSettings: () => void;
}

export interface TripHistoryScreenProps {
  onBack: () => void;
}

export interface SettingsScreenProps {
  onBack: () => void;
}

// Language and theme types
export interface LanguageStrings {
  // App basics
  appName: string;
  
  // Navigation
  viewTripHistory: string;
  settings: string;
  back: string;
  
  // History
  tripHistory: string;
  noTrips: string;
  delete: string;
  
  // Settings
  language: string;
  theme: string;
  auto: string;
  light: string;
  dark: string;
}

export type LanguageCode = 'en' | 'de' | 'fr' | 'es' | 'it' | 'pt' | 'nl' | 'pl';
export type ThemeMode = 'auto' | 'light' | 'dark';

// Additional types for compatibility

// Location and geographical types
export interface Coordinates {
  latitude: number;
  longitude: number;
  accuracy?: number;
}

export interface LocationData {
  coords: Coordinates;
  timestamp?: number;
}

export interface SchengenResult {
  inSchengen: boolean;
  country: string | null;
}

// Permission types
export interface PermissionStatus {
  foreground: boolean;
  background: boolean;
  notifications: boolean;
}

// Schengen country types
export type SchengenCountryCode = 
  | 'Austria'
  | 'Belgium'
  | 'CzechRepublic'
  | 'Denmark'
  | 'Estonia'
  | 'Finland'
  | 'France'
  | 'Germany'
  | 'Greece'
  | 'Hungary'
  | 'Iceland'
  | 'Italy'
  | 'Latvia'
  | 'Liechtenstein'
  | 'Lithuania'
  | 'Luxembourg'
  | 'Malta'
  | 'Netherlands'
  | 'Norway'
  | 'Poland'
  | 'Portugal'
  | 'Slovakia'
  | 'Slovenia'
  | 'Spain'
  | 'Sweden'
  | 'Switzerland';

export type Polygon = [number, number][];

export type SchengenCountries = {
  [key in SchengenCountryCode]: Polygon;
};

// SwipeableRow component props
export interface SwipeableRowProps {
  children: React.ReactNode;
  onDelete: (index: number) => void;
  index: number;
  onContentPress?: () => void;
  disabled?: boolean; // Prevents swiping for active trips
}

// TripDetailsModal component props
export interface TripDetailsModalProps {
  trip: Trip | null;
  visible: boolean;
  onClose: () => void;
}
