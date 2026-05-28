import { StyleSheet } from 'react-native';
import { getColors, getCurrentColorScheme, Colors } from './theme';

const createStyles = (theme: Colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  tripHistoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 92,
    paddingBottom: 20,
    backgroundColor: theme.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  backButton: {
    marginRight: 15,
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: theme.primary,
    fontWeight: '600',
  },
  tripHistoryTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.text,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  emptyHistoryContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  emptyHistoryText: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.textMuted,
    marginBottom: 10,
  },
  emptyHistorySubtext: {
    fontSize: 16,
    color: theme.textMuted,
    textAlign: 'center',
  },
  tripCard: {
    backgroundColor: theme.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: theme.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: theme.border,
  },
  tripHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  tripHeaderRight: {
    alignItems: 'flex-end',
  },
  tripTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
  },
  tripDuration: {
    fontSize: 14,
    color: theme.primary,
    fontWeight: '600',
  },
  tripDates: {
    marginBottom: 12,
  },
  tripDate: {
    fontSize: 14,
    color: theme.textSecondary,
    marginBottom: 4,
  },
  tripStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  tripStat: {
    alignItems: 'center',
    flex: 1,
  },
  tripStatNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.primary,
    marginBottom: 4,
  },
  tripStatLabel: {
    fontSize: 12,
    color: theme.textMuted,
    textAlign: 'center',
  },
  countriesContainer: {
    marginBottom: 12,
  },
  countriesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.text,
    marginBottom: 4,
  },
  countriesText: {
    fontSize: 14,
    color: theme.textSecondary,
    fontStyle: 'italic',
  },
  tripCardFooter: {
    borderTopWidth: 1,
    borderTopColor: theme.border,
    paddingTop: 8,
  },
  tripCardTapHint: {
    fontSize: 12,
    color: theme.textMuted,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  
  // Swipeable row styles
  swipeContainer: {
    position: 'relative',
    overflow: 'hidden',
  },
  deleteBackground: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 100,
    backgroundColor: theme.buttonDanger,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButton: {
    width: 80,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteText: {
    color: theme.buttonDangerText,
    fontWeight: 'bold',
    fontSize: 16,
  },
  swipeableContent: {
    backgroundColor: theme.background,
  },
});

// Create default styles with light theme for backward compatibility
const defaultTheme = getColors('light');
export default createStyles(defaultTheme);

// Export a function to get styles with updated theme
export const getTripHistoryStyles = (colorScheme?: 'light' | 'dark' | null) => {
  const currentTheme = getColors(colorScheme || getCurrentColorScheme());
  return createStyles(currentTheme);
};
