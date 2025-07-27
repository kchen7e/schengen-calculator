import React from 'react';
import { useSystemTheme } from '../styles/theme';
import type { ColorSchemeName } from 'react-native';

/**
 * Custom hook for getting themed styles that automatically update when the system theme changes
 * @param styleFunction Function that takes a color scheme and returns styles
 * @returns Memoized styles that update when the theme changes
 */
export const useThemedStyles = <T>(
  styleFunction: (colorScheme: ColorSchemeName) => T
): T => {
  const colorScheme = useSystemTheme();
  
  return React.useMemo(() => {
    return styleFunction(colorScheme);
  }, [colorScheme, styleFunction]);
};

export default useThemedStyles;
