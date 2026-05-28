// Centralized style exports for better organization and easier imports
export { getAppStyles } from './AppStyles';
export { getModalStyles } from './ModalStyles';
export { getTripHistoryStyles } from './TripHistoryStyles';

// Theme exports
export { 
  lightColors, 
  darkColors, 
  getColors, 
  getCurrentColorScheme, 
  useSystemTheme,
  useStatusBarTheme
} from './theme';
export type { Colors, ThemeMode } from './theme';

// Hook exports
export { useThemedStyles } from '../hooks/useThemedStyles';
