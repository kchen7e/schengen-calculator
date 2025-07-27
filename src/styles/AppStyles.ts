import { StyleSheet } from 'react-native';
import { getColors, getCurrentColorScheme, Colors } from './theme';

const createStyles = (theme: Colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  scrollContainer: {
    padding: 20,
    paddingTop: 60,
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
});

// Create default styles with light theme for backward compatibility
const defaultTheme = getColors('light');
export default createStyles(defaultTheme);

// Export a function to get styles with updated theme
export const getAppStyles = (colorScheme?: 'light' | 'dark' | null) => {
  const currentTheme = getColors(colorScheme || getCurrentColorScheme());
  return createStyles(currentTheme);
};
