import { StyleSheet } from 'react-native';
import { getColors, getCurrentColorScheme, Colors } from './theme';

const createStyles = (theme: Colors) => StyleSheet.create({
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: theme.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: theme.surface,
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
    shadowColor: theme.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.text,
  },
  modalCloseButton: {
    padding: 5,
  },
  modalCloseText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.textMuted,
  },
  modalScrollView: {
    maxHeight: '85%',
  },
  modalSection: {
    marginBottom: 20,
  },
  modalSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: theme.text,
  },
  modalText: {
    fontSize: 16,
    marginBottom: 8,
    color: theme.textSecondary,
    lineHeight: 22,
  },
  
  // Entry/Exit Styles
  entryExitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.card,
    padding: 15,
    marginVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.border,
  },
  entryExitLeft: {
    flex: 1,
  },
  entryExitCenter: {
    flex: 1,
    alignItems: 'center',
  },
  entryExitRight: {
    flex: 1,
    alignItems: 'flex-end',
  },
  entryExitDate: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.text,
    marginBottom: 4,
  },
  entryExitTime: {
    fontSize: 12,
    color: theme.textMuted,
  },
  entryExitDateUnknown: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.warning,
    fontStyle: 'italic',
    marginBottom: 4,
  },
  entryExitTimeUnknown: {
    fontSize: 12,
    color: theme.warning,
    fontStyle: 'italic',
  },
  entryExitCountry: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.primary,
    textAlign: 'center',
  },
  entryExitArrow: {
    fontSize: 18,
    color: theme.textMuted,
    marginHorizontal: 10,
  },
  addExitButton: {
    backgroundColor: theme.warning,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginTop: 5,
  },
  addExitButtonText: {
    color: theme.buttonText,
    fontSize: 12,
    fontWeight: '600',
  },
});

// Create default styles with light theme for backward compatibility
const defaultTheme = getColors('light');
export default createStyles(defaultTheme);

// Export a function to get styles with updated theme
export const getModalStyles = (colorScheme?: 'light' | 'dark' | null) => {
  const currentTheme = getColors(colorScheme || getCurrentColorScheme());
  return createStyles(currentTheme);
};
