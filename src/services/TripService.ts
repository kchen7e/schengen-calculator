import AsyncStorage from '@react-native-async-storage/async-storage';
import { getCurrentUtcDate, calculateDaysDifference } from './DateUtils';
import type { 
  TrackingData, 
  TripSummary, 
  TripSegment, 
  LocationEntry, 
  LocationExit,
  AsyncStorageKeys,
  Trip 
} from '../types';

// Generate trip summary from tracking data
export function generateTripSummary(trackingData: TrackingData): TripSummary {
  const { entries, exits, startDate } = trackingData;
  const endDate = getCurrentUtcDate();
  
  // Calculate total days in Schengen
  let totalDaysInSchengen = 0;
  const tripSegments: TripSegment[] = [];
  
  // Sort entries and exits by timestamp
  const sortedEntries = [...entries].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  const sortedExits = [...exits].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  
  // Match entries with exits to create trip segments
  for (let i = 0; i < sortedEntries.length; i++) {
    const entry = sortedEntries[i];
    const correspondingExit = sortedExits.find(exit => 
      new Date(exit.timestamp).getTime() > new Date(entry.timestamp).getTime()
    );
    
    const entryDate = new Date(entry.timestamp);
    const exitDate = correspondingExit ? new Date(correspondingExit.timestamp) : new Date();
    const daysInCountry = (exitDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24);
    
    totalDaysInSchengen += daysInCountry;
    
    tripSegments.push({
      country: entry.country || 'Unknown',
      entryDate: entry.timestamp,
      exitDate: correspondingExit ? correspondingExit.timestamp : null,
      daysSpent: daysInCountry,
      entryLocation: {
        latitude: entry.latitude,
        longitude: entry.longitude,
        address: entry.address
      },
      exitLocation: correspondingExit ? {
        latitude: correspondingExit.latitude,
        longitude: correspondingExit.longitude,
        address: correspondingExit.address
      } : null
    });
  }
  
  // Calculate trip duration
  const startDateTime = new Date(startDate || '');
  const endDateTime = new Date(endDate);
  const totalDuration = Math.ceil((endDateTime.getTime() - startDateTime.getTime()) / (1000 * 60 * 60 * 24));
  
  // Get unique countries visited
  const countriesVisited = [...new Set(entries.map(entry => entry.country).filter(Boolean))];
  
  // Calculate remaining days (assuming 90 days per 180-day period)
  const remainingDays = Math.max(0, 90 - Math.floor(totalDaysInSchengen));
  
  return {
    id: `trip_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    startDate: startDate || '',
    endDate,
    totalDuration,
    totalDaysInSchengen: Math.floor(totalDaysInSchengen),
    remainingDays,
    countriesVisited,
    totalEntries: entries.length,
    totalExits: exits.length,
    entriesCount: entries.length,
    exitsCount: exits.length,
    tripSegments,
    rawData: {
      entries: [...entries],
      exits: [...exits]
    }
  };
}

// Save trip to history
export async function saveTripToHistory(tripSummary: TripSummary): Promise<boolean> {
  try {
    const existingHistory = await AsyncStorage.getItem('schengenTripHistory' as AsyncStorageKeys);
    const history: Trip[] = existingHistory ? JSON.parse(existingHistory) : [];
    
    // Add new trip to history
    history.push(tripSummary);
    
    // Save updated history
    await AsyncStorage.setItem('schengenTripHistory' as AsyncStorageKeys, JSON.stringify(history));
    
    return true;
  } catch (error) {
    console.error('Error saving trip to history:', error);
    return false;
  }
}

// Migrate old trip history format to new format
export async function migrateTripHistory(existingHistory?: Trip[]): Promise<Trip[]> {
  try {
    let history: Trip[];
    
    if (existingHistory) {
      history = existingHistory;
    } else {
      const storedHistory = await AsyncStorage.getItem('schengenTripHistory' as AsyncStorageKeys);
      history = storedHistory ? JSON.parse(storedHistory) : [];
    }
    
    if (history.length === 0) return [];
    
    // Sort trips by start date
    const sortedTrips = history.sort((a, b) => 
      new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );
    
    // Merge trips that are within 180-day periods
    const mergedTrips: Trip[] = [];
    let currentPeriod: Trip[] = [];
    
    for (const trip of sortedTrips) {
      if (currentPeriod.length === 0) {
        currentPeriod.push(trip);
      } else {
        const lastTrip = currentPeriod[currentPeriod.length - 1];
        const daysBetween = (new Date(trip.startDate).getTime() - new Date(lastTrip.endDate).getTime()) / (1000 * 60 * 60 * 24);
        
        if (daysBetween <= 180) {
          // Within 180-day period, add to current period
          currentPeriod.push(trip);
        } else {
          // Start new 180-day period
          if (currentPeriod.length > 1) {
            // Merge current period into single trip
            const mergedTrip = mergeTripPeriod(currentPeriod);
            mergedTrips.push(mergedTrip);
          } else {
            mergedTrips.push(currentPeriod[0]);
          }
          currentPeriod = [trip];
        }
      }
    }
    
    // Handle remaining trips in current period
    if (currentPeriod.length > 1) {
      const mergedTrip = mergeTripPeriod(currentPeriod);
      mergedTrips.push(mergedTrip);
    } else if (currentPeriod.length === 1) {
      mergedTrips.push(currentPeriod[0]);
    }
    
    // Save merged history
    await AsyncStorage.setItem('schengenTripHistory' as AsyncStorageKeys, JSON.stringify(mergedTrips));
    
    return mergedTrips;
  } catch (error) {
    console.error('Error migrating trip history:', error);
    return [];
  }
}

// Helper function to merge multiple trips into a single 180-day period
function mergeTripPeriod(trips: Trip[]): Trip {
  const firstTrip = trips[0];
  const lastTrip = trips[trips.length - 1];
  
  // Combine all entries and exits
  const allEntries: LocationEntry[] = [];
  const allExits: LocationExit[] = [];
  const allCountries = new Set<string>();
  const allSegments: TripSegment[] = [];
  
  let totalDaysInSchengen = 0;
  let totalEntries = 0;
  let totalExits = 0;
  
  trips.forEach(trip => {
    if (trip.rawData) {
      allEntries.push(...trip.rawData.entries);
      allExits.push(...trip.rawData.exits);
    }
    
    trip.countriesVisited.forEach(country => allCountries.add(country));
    allSegments.push(...trip.tripSegments);
    totalDaysInSchengen += trip.totalDaysInSchengen;
    totalEntries += trip.totalEntries;
    totalExits += trip.totalExits;
  });
  
  // Calculate merged trip duration
  const startDate = firstTrip.startDate;
  const endDate = lastTrip.endDate;
  const totalDuration = Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24));
  
  return {
    id: `merged_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    startDate,
    endDate,
    totalDuration,
    totalDaysInSchengen,
    remainingDays: Math.max(0, 90 - totalDaysInSchengen),
    countriesVisited: Array.from(allCountries),
    totalEntries,
    totalExits,
    entriesCount: totalEntries,
    exitsCount: totalExits,
    tripSegments: allSegments.sort((a, b) => new Date(a.entryDate).getTime() - new Date(b.entryDate).getTime()),
    rawData: {
      entries: allEntries.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()),
      exits: allExits.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
    }
  };
}

// Add manual exit to a trip
export async function addManualExit(
  tripHistory: Trip[], 
  tripIndex: number, 
  entryIndex: number, 
  exitDate: Date
): Promise<Trip[]> {
  try {
    const updatedHistory = [...tripHistory];
    const trip = updatedHistory[tripIndex];
    
    if (!trip || !trip.rawData || !trip.rawData.entries[entryIndex]) {
      throw new Error('Invalid trip or entry index');
    }
    
    const entry = trip.rawData.entries[entryIndex];
    
    // Create manual exit
    const manualExit: LocationExit = {
      timestamp: exitDate.toISOString(),
      latitude: entry.latitude,
      longitude: entry.longitude,
      address: `Manual exit from ${entry.country || 'Unknown'}`,
      country: entry.country,
      isManualExit: true
    };
    
    // Add to trip's exits
    trip.rawData.exits.push(manualExit);
    
    // Regenerate trip summary with new exit
    const newTrackingData: TrackingData = {
      entries: trip.rawData.entries,
      exits: trip.rawData.exits,
      startDate: trip.startDate,
      isTracking: false,
      isActive: false
    };
    
    const updatedSummary = generateTripSummary(newTrackingData);
    
    // Update trip with new summary data
    updatedHistory[tripIndex] = {
      ...trip,
      ...updatedSummary,
      id: trip.id // Keep original ID
    };
    
    // Save updated history
    await AsyncStorage.setItem('schengenTripHistory' as AsyncStorageKeys, JSON.stringify(updatedHistory));
    
    return updatedHistory;
  } catch (error) {
    console.error('Error adding manual exit:', error);
    throw error;
  }
}

// Get tracking data from AsyncStorage
export async function getTrackingData(): Promise<TrackingData | null> {
  try {
    const data = await AsyncStorage.getItem('schengenTrackingData' as AsyncStorageKeys);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading tracking data:', error);
    return null;
  }
}

// Save tracking data to AsyncStorage
export async function saveTrackingData(trackingData: TrackingData): Promise<void> {
  try {
    await AsyncStorage.setItem('schengenTrackingData' as AsyncStorageKeys, JSON.stringify(trackingData));
  } catch (error) {
    console.error('Error saving tracking data:', error);
    throw error;
  }
}

// Get trip history from AsyncStorage
export async function getTripHistory(): Promise<TripSummary[]> {
  try {
    const history = await AsyncStorage.getItem('schengenTripHistory' as AsyncStorageKeys);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error('Error loading trip history:', error);
    return [];
  }
}

// Migrate old data - alias for migrateTripHistory
export async function migrateOldData(): Promise<Trip[]> {
  return migrateTripHistory();
}
