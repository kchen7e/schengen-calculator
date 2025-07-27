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

// Entry and Exit types
export interface LocationEntry {
  timestamp: string;
  latitude: number;
  longitude: number;
  address: string;
  country?: string;
}

export interface LocationExit {
  timestamp: string;
  latitude: number;
  longitude: number;
  address: string;
  country?: string;
  isManualExit?: boolean;
}

// Trip and tracking types
export interface TrackingData {
  entries: LocationEntry[];
  exits: LocationExit[];
  startDate: string | null;
  isTracking: boolean;
  isActive?: boolean; // deprecated, use isTracking
  lastStopLocation?: {
    latitude: number;
    longitude: number;
    country: string;
    timestamp: string;
  };
}

export interface TripSegment {
  country: string;
  entryDate: string;
  exitDate: string | null;
  daysSpent: number;
  entryLocation: {
    latitude: number;
    longitude: number;
    address: string;
  };
  exitLocation: {
    latitude: number;
    longitude: number;
    address: string;
  } | null;
}

export interface TripSummary {
  id: string;
  startDate: string;
  endDate: string;
  totalDuration: number;
  totalDaysInSchengen: number;
  remainingDays: number;
  countriesVisited: string[];
  countries?: string[]; // alias for countriesVisited
  totalDays?: number; // alias for totalDaysInSchengen
  totalEntries: number;
  totalExits: number;
  entriesCount: number;
  exitsCount: number;
  tripSegments: TripSegment[];
  rawData: {
    entries: LocationEntry[];
    exits: LocationExit[];
  };
}

// Component prop types
export interface MainScreenProps {
  onViewTripHistory: () => void;
  onViewSettings: () => void;
  onRefreshData?: () => void;
}

export interface TripHistoryScreenProps {
  onBack: () => void;
  onTripPress: (trip: TripSummary) => void;
}

export interface TripDetailsModalProps {
  trip: TripSummary | null;
  visible: boolean;
  onClose: () => void;
}

export interface SwipeableRowProps {
  children: React.ReactNode;
  onDelete: (index: number) => void;
  index: number;
  onContentPress?: () => void;
}

// Permission types
export interface PermissionStatus {
  foreground: boolean;
  background: boolean;
  notifications: boolean;
}

// Constants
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

// Task Manager types
export interface BackgroundTaskData {
  locations?: LocationData[];
}

export interface BackgroundTaskError {
  code: number;
  message: string;
}

export interface BackgroundTaskEvent {
  data: BackgroundTaskData;
  error?: BackgroundTaskError;
}

// Additional types for App.tsx
export type Trip = TripSummary;

export type AsyncStorageKeys = 
  | 'schengenTrackingData'
  | 'schengenTripHistory'
  | 'schengenAppVersion';

export type LocationEvent = LocationEntry;

// Re-export SettingsService types for convenience
export type { ThemePreference, LanguagePreference, AppSettings } from '../services/SettingsService';

// Re-export language data types for convenience
export type { LanguageStrings } from '../data/languageData';

// React types
export interface ReactNode {
  children?: React.ReactNode;
}

// JSX namespace for React components
declare global {
  namespace JSX {
    interface Element extends React.ReactElement<any, any> { }
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}
