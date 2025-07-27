import React from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import { getSettings, type ThemePreference } from '../services/SettingsService';

export type ThemeMode = 'light' | 'dark' | 'auto';

export interface Colors {
  // Background colors
  background: string;
  surface: string;
  card: string;
  
  // Text colors
  text: string;
  textSecondary: string;
  textMuted: string;
  
  // Primary colors
  primary: string;
  primaryLight: string;
  primaryDark: string;
  
  // Status colors
  success: string;
  warning: string;
  error: string;
  info: string;
  
  // Border and shadow colors
  border: string;
  shadow: string;
  overlay: string;
  
  // Button colors
  buttonBackground: string;
  buttonText: string;
  buttonSecondary: string;
  buttonSecondaryText: string;
  buttonDanger: string;
  buttonDangerText: string;
}

export const lightColors: Colors = {
  // Background colors
  background: '#ffffff',
  surface: '#f8f9fa',
  card: '#ffffff',
  
  // Text colors
  text: '#2c3e50',
  textSecondary: '#34495e',
  textMuted: '#7f8c8d',
  
  // Primary colors
  primary: '#3498db',
  primaryLight: '#5dade2',
  primaryDark: '#2980b9',
  
  // Status colors
  success: '#27ae60',
  warning: '#f39c12',
  error: '#e74c3c',
  info: '#3498db',
  
  // Border and shadow colors
  border: '#ecf0f1',
  shadow: '#000000',
  overlay: 'rgba(0, 0, 0, 0.5)',
  
  // Button colors
  buttonBackground: '#3498db',
  buttonText: '#ffffff',
  buttonSecondary: '#95a5a6',
  buttonSecondaryText: '#ffffff',
  buttonDanger: '#e74c3c',
  buttonDangerText: '#ffffff',
};

export const darkColors: Colors = {
  // Background colors
  background: '#1a1a1a',
  surface: '#2d2d2d',
  card: '#3d3d3d',
  
  // Text colors
  text: '#ffffff',
  textSecondary: '#e8e8e8',
  textMuted: '#a0a0a0',
  
  // Primary colors
  primary: '#5dade2',
  primaryLight: '#85c1e9',
  primaryDark: '#3498db',
  
  // Status colors
  success: '#58d68d',
  warning: '#f7dc6f',
  error: '#ec7063',
  info: '#5dade2',
  
  // Border and shadow colors
  border: '#4a4a4a',
  shadow: '#000000',
  overlay: 'rgba(0, 0, 0, 0.7)',
  
  // Button colors
  buttonBackground: '#5dade2',
  buttonText: '#1a1a1a',
  buttonSecondary: '#6c757d',
  buttonSecondaryText: '#ffffff',
  buttonDanger: '#ec7063',
  buttonDangerText: '#ffffff',
};

export const getColors = (colorScheme: ColorSchemeName): Colors => {
  return colorScheme === 'dark' ? darkColors : lightColors;
};

export const getCurrentColorScheme = (): ColorSchemeName => {
  return Appearance.getColorScheme();
};

export const getEffectiveColorScheme = async (themePreference?: ThemePreference): Promise<ColorSchemeName> => {
  const preference = themePreference || (await getSettings()).theme;
  
  if (preference === 'auto') {
    return getCurrentColorScheme();
  }
  
  return preference === 'dark' ? 'dark' : 'light';
};

export const useSystemTheme = () => {
  const [colorScheme, setColorScheme] = React.useState<ColorSchemeName>(getCurrentColorScheme());
  const [userPreference, setUserPreference] = React.useState<ThemePreference>('auto');
  
  React.useEffect(() => {
    // Load user preference
    getSettings().then(settings => {
      setUserPreference(settings.theme);
      
      // Set initial theme based on preference
      if (settings.theme === 'auto') {
        setColorScheme(getCurrentColorScheme());
      } else {
        setColorScheme(settings.theme === 'dark' ? 'dark' : 'light');
      }
    });
  }, []);
  
  React.useEffect(() => {
    // Only listen to system changes if user preference is 'auto'
    if (userPreference !== 'auto') {
      return;
    }
    
    const subscription = Appearance.addChangeListener(({ colorScheme: newColorScheme }) => {
      setColorScheme(newColorScheme);
    });
    
    return () => subscription?.remove();
  }, [userPreference]);
  
  // Method to update theme preference
  const updateThemePreference = React.useCallback((preference: ThemePreference) => {
    setUserPreference(preference);
    
    if (preference === 'auto') {
      setColorScheme(getCurrentColorScheme());
    } else {
      setColorScheme(preference === 'dark' ? 'dark' : 'light');
    }
  }, []);
  
  return colorScheme;
};
