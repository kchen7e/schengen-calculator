import { StyleSheet } from 'react-native';
import { getColors, getCurrentColorScheme, Colors } from './theme';

const createStyles = (theme: Colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  scrollContainer: {
    padding: 20,
    paddingTop: 92,
    paddingBottom: 40,
  },
  settingsScrollContainer: {
    padding: 20,
    paddingTop: 120,
    paddingBottom: 40,
    alignItems: 'center',
  },
  settingsContent: {
    width: '100%',
    maxWidth: 520,
  },
  settingsHeader: {
    width: '100%',
    marginBottom: 14,
  },
  settingsBackButton: {
    backgroundColor: theme.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 18,
  },
  settingsSection: {
    backgroundColor: theme.card,
    padding: 16,
    borderRadius: 10,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: theme.border,
    shadowColor: theme.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  settingsSectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.text,
    marginBottom: 12,
  },
  settingsOption: {
    backgroundColor: theme.primary,
    borderWidth: 1,
    borderColor: theme.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  settingsOptionSelected: {
    backgroundColor: theme.success,
    borderColor: theme.success,
  },
  settingsOptionText: {
    color: theme.buttonText,
    fontSize: 16,
    fontWeight: '600',
  },
  settingsOptionTextSelected: {
    color: theme.buttonText,
  },
  settingsOptionDescription: {
    color: theme.buttonText,
    fontSize: 12,
    marginTop: 4,
    lineHeight: 16,
    opacity: 0.85,
  },
  settingsOptionDescriptionSelected: {
    color: theme.buttonText,
    opacity: 0.85,
  },
  settingsPickerButton: {
    backgroundColor: theme.primary,
    borderWidth: 1,
    borderColor: theme.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  settingsPickerButtonText: {
    color: theme.buttonText,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: theme.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  pickerModal: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: theme.card,
    borderRadius: 10,
    padding: 16,
  },
  pickerModalTitle: {
    color: theme.text,
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 14,
  },
  pickerOption: {
    backgroundColor: theme.primary,
    borderWidth: 1,
    borderColor: theme.primary,
    borderRadius: 8,
    padding: 14,
    marginBottom: 10,
  },
  pickerOptionSelected: {
    backgroundColor: theme.success,
    borderColor: theme.success,
  },
  pickerOptionText: {
    color: theme.buttonText,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  pickerOptionTextSelected: {
    color: theme.buttonText,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: theme.text,
  },
  statusContainer: {
    backgroundColor: theme.card,
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: theme.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statusText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: theme.text,
  },
  daysText: {
    fontSize: 16,
    color: theme.textSecondary,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    flexWrap: 'wrap',
  },
  statBox: {
    backgroundColor: theme.card,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    width: '48%',
    marginBottom: 10,
    shadowColor: theme.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.primary,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: theme.textMuted,
    textAlign: 'center',
  },
  buttonContainer: {
    marginBottom: 30,
  },
  startButton: {
    backgroundColor: theme.success,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  stopButton: {
    backgroundColor: theme.error,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  historyButton: {
    backgroundColor: theme.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: theme.buttonText,
    fontSize: 16,
    fontWeight: '600',
  },
  historyContainer: {
    backgroundColor: theme.card,
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  historyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: theme.text,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  historyLeft: {
    flex: 1,
  },
  historyType: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.text,
  },
  historyCountry: {
    fontSize: 14,
    color: theme.textSecondary,
    marginTop: 2,
  },
  historyDate: {
    fontSize: 14,
    color: theme.textMuted,
  },
  infoContainer: {
    backgroundColor: theme.card,
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  infoText: {
    fontSize: 14,
    color: theme.textSecondary,
    lineHeight: 20,
  },
  floatingBackButton: {
    position: 'absolute',
    top: 92,
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.surface,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  floatingBackText: {
    fontSize: 18,
    color: theme.text,
    lineHeight: 20,
  },
});

// Create default styles with light theme for backward compatibility
const defaultTheme = getColors('light');
export default createStyles(defaultTheme);

// Export a function to get styles with updated theme
export const getAppStyles = (colorScheme?: 'light' | 'dark' | null) => {
  const currentTheme = getColors(colorScheme || getCurrentColorScheme());
  return createStyles(currentTheme);
};
