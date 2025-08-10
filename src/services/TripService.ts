import AsyncStorage from '@react-native-async-storage/async-storage';
import { Trip, TripHistory } from '../types';

const TRIP_HISTORY_KEY = 'trip_history';
const CURRENT_LOCATION_KEY = 'current_location';

export class TripService {
  /**
   * Get all trips from storage
   */
  static async getTripHistory(): Promise<TripHistory> {
    try {
      const data = await AsyncStorage.getItem(TRIP_HISTORY_KEY);
      if (data) {
        return JSON.parse(data);
      }
      return { trips: [] };
    } catch (error) {
      console.error('Error getting trip history:', error);
      return { trips: [] };
    }
  }

  /**
   * Save trip history to storage
   */
  static async saveTripHistory(history: TripHistory): Promise<void> {
    try {
      await AsyncStorage.setItem(TRIP_HISTORY_KEY, JSON.stringify(history));
    } catch (error) {
      console.error('Error saving trip history:', error);
      throw error;
    }
  }

  /**
   * Check if a trip is still active (has Schengen entry within 180 days)
   */
  static isActiveTrip(trip: Trip): boolean {
    // Special case: newly created trip with no Schengen entry yet
    // Consider it active if it has no records (ready for first location)
    if (!trip.schengenEntryDate && trip.records.length === 0) {
      return true;
    }
    
    // ACTIVE = Has Schengen entry date within past 180 days
    if (trip.schengenEntryDate) {
      const now = Date.now();
      const daysSinceEntry = (now - trip.schengenEntryDate) / (1000 * 60 * 60 * 24);
      return daysSinceEntry <= 180;
    }
    
    return false;
  }

  /**
   * Get the last active trip (if any)
   */
  static async getLastActiveTrip(): Promise<Trip | null> {
    const history = await this.getTripHistory();
    console.log(`🔍 Checking for active trips from ${history.trips.length} total trips`);
    
    // Find the most recent trip that is still active
    const activeTrips = history.trips.filter(trip => {
      const isActive = this.isActiveTrip(trip);
      console.log(`Trip ${trip.id}: schengenEntryDate=${trip.schengenEntryDate ? new Date(trip.schengenEntryDate).toLocaleString() : 'None'}, isActive=${isActive}`);
      
      if (trip.schengenEntryDate) {
        const now = Date.now();
        const daysSinceEntry = (now - trip.schengenEntryDate) / (1000 * 60 * 60 * 24);
        console.log(`  - Days since entry: ${daysSinceEntry.toFixed(1)}`);
      }
      
      return isActive;
    });
    
    console.log(`Found ${activeTrips.length} active trips`);
    
    if (activeTrips.length === 0) return null;
    
    // Return the most recent active trip
    const selectedTrip = activeTrips.sort((a, b) => (b.schengenEntryDate || 0) - (a.schengenEntryDate || 0))[0];
    console.log(`Selected active trip: ${selectedTrip.id}`);
    return selectedTrip;
  }

  /**
   * Get the most recent trip (active or inactive) that is within 180 days
   */
  static async getLastRecentTrip(): Promise<Trip | null> {
    const history = await this.getTripHistory();
    
    if (history.trips.length === 0) return null;
    
    // Sort trips by most recent schengenEntryDate
    const sortedTrips = history.trips.sort((a, b) => (b.schengenEntryDate || 0) - (a.schengenEntryDate || 0));
    const mostRecentTrip = sortedTrips[0];
    
    // Check if within 180 day window
    if (mostRecentTrip.schengenEntryDate) {
      const now = Date.now();
      const daysSinceEntry = (now - mostRecentTrip.schengenEntryDate) / (1000 * 60 * 60 * 24);
      
      if (daysSinceEntry <= 180) {
        return mostRecentTrip;
      }
    }
    
    return null;
  }

  /**
   * Create a new trip
   */
  static createNewTrip(): Trip {
    return {
      id: Date.now().toString(),
      schengenEntryDate: null,
      schengenExitDate: null,
      records: []
    };
  }

  /**
   * Add or update a trip in history
   */
  static async saveTrip(trip: Trip): Promise<void> {
    const history = await this.getTripHistory();
    
    const existingIndex = history.trips.findIndex(t => t.id === trip.id);
    
    if (existingIndex >= 0) {
      history.trips[existingIndex] = trip;
    } else {
      history.trips.push(trip);
    }
    
    await this.saveTripHistory(history);
  }

  /**
   * Update current location (always, regardless of tracking status)
   */
  static async updateCurrentLocation(country: string, isSchengen: boolean): Promise<void> {
    try {
      const locationData = {
        country,
        isSchengen,
        timestamp: Date.now()
      };
      await AsyncStorage.setItem(CURRENT_LOCATION_KEY, JSON.stringify(locationData));
    } catch (error) {
      console.error('Error saving current location:', error);
    }
  }

  /**
   * Get current location
   */
  static async getCurrentLocation(): Promise<{
    country: string | null;
    isSchengen: boolean;
    timestamp: number | null;
  }> {
    try {
      const data = await AsyncStorage.getItem(CURRENT_LOCATION_KEY);
      if (data) {
        const locationData = JSON.parse(data);
        return {
          country: locationData.country,
          isSchengen: locationData.isSchengen,
          timestamp: locationData.timestamp
        };
      }
    } catch (error) {
      console.error('Error getting current location:', error);
    }
    
    return {
      country: null,
      isSchengen: false,
      timestamp: null
    };
  }

  /**
   * Process location change when tracking is active
   */
  static async processLocationChange(newCountry: string, isSchengen: boolean): Promise<void> {
    console.log(`=== PROCESSING LOCATION CHANGE ===`);
    console.log(`New country: ${newCountry}, isSchengen: ${isSchengen}`);
    
    // Get active trip (has Schengen entry within 180 days)
    const activeTrip = await this.getLastActiveTrip();
    if (!activeTrip) {
      console.log('No active trip to process location change');
      return;
    }

    console.log(`Active trip found: ${activeTrip.id}`);
    console.log(`Current records: ${activeTrip.records.length}`);
    console.log(`Schengen entry date: ${activeTrip.schengenEntryDate ? new Date(activeTrip.schengenEntryDate).toLocaleString() : 'None'}`);
    console.log(`Schengen exit date: ${activeTrip.schengenExitDate ? new Date(activeTrip.schengenExitDate).toLocaleString() : 'None'}`);

    const now = Date.now();
    const lastRecord = activeTrip.records[activeTrip.records.length - 1];
    
    console.log(`Last record:`, lastRecord);
    
    // If no records yet, this is the first location
    if (!lastRecord) {
      console.log('No previous records - this is first location');
      if (isSchengen && newCountry !== 'Outside Schengen') {
        // First Schengen entry
        if (!activeTrip.schengenEntryDate) {
          activeTrip.schengenEntryDate = now;
          console.log(`Set Schengen entry date: ${new Date(now).toLocaleString()}`);
        }
        const newRecord = {
          country: newCountry,
          entryDate: now,
          exitDate: null,
          isSchengen: true
        };
        activeTrip.records.push(newRecord);
        console.log(`Added first entry record:`, newRecord);
      } else {
        console.log(`First location is outside Schengen (${newCountry}) - no record added`);
      }
      await this.saveTrip(activeTrip);
      console.log('=== SAVED TRIP AFTER FIRST LOCATION ===');
      return;
    }

    // Check if we're still in the same country/location AND the record is still active (no exit date)
    if (lastRecord.country === newCountry && lastRecord.exitDate === null) {
      console.log(`Still in same location: ${newCountry} with active record - no changes needed`);
      return; // No change needed
    }

    console.log(`Location change detected: ${lastRecord.country} → ${newCountry}`);

    // Exit current country if still active (no exit date)
    if (lastRecord.exitDate === null) {
      lastRecord.exitDate = now;
      console.log(`Exited ${lastRecord.country} at ${new Date(now).toLocaleString()}`);
    } else {
      console.log(`Previous record already had exit date: ${new Date(lastRecord.exitDate).toLocaleString()}`);
      console.log(`Adding new record after previous exit...`);
    }

    // Check Schengen boundary crossing for entry/exit counting
    const wasInSchengen = lastRecord.isSchengen;
    const isNowInSchengen = isSchengen && newCountry !== 'Outside Schengen';
    
    // SCHENGEN ENTRY: Previous was non-Schengen, current is Schengen
    if (!wasInSchengen && isNowInSchengen) {
      if (!activeTrip.schengenEntryDate) {
        activeTrip.schengenEntryDate = now;
        console.log(`🟢 SCHENGEN ENTRY: Set entry date ${new Date(now).toLocaleString()}`);
      } else {
        console.log(`🟢 SCHENGEN RE-ENTRY: Already have entry date ${new Date(activeTrip.schengenEntryDate).toLocaleString()}`);
      }
    }
    
    // SCHENGEN EXIT: Previous was Schengen, current is non-Schengen  
    if (wasInSchengen && !isNowInSchengen) {
      activeTrip.schengenExitDate = now;
      console.log(`🔴 SCHENGEN EXIT: Set exit date ${new Date(now).toLocaleString()}`);
    }

    // Add new country record
    const newRecord = {
      country: newCountry,
      entryDate: now,
      exitDate: null,
      isSchengen: isNowInSchengen
    };
    activeTrip.records.push(newRecord);
    console.log(`Added new country record:`, newRecord);

    await this.saveTrip(activeTrip);
    console.log(`=== SAVED TRIP AFTER LOCATION CHANGE ===`);
    
    // Verify the save
    const verifyTrip = await this.getLastActiveTrip();
    if (verifyTrip) {
      console.log(`Verification - Trip now has ${verifyTrip.records.length} records:`);
      verifyTrip.records.forEach((record, index) => {
        console.log(`  Record ${index}: ${record.country}, entry: ${new Date(record.entryDate).toLocaleString()}, exit: ${record.exitDate ? new Date(record.exitDate).toLocaleString() : 'Active'}`);
      });
    }
  }

  /**
   * Get current trip status for display on main screen
   */
  static async getCurrentTripStatus(): Promise<{
    isInTrip: boolean;
    isTracking: boolean;
    currentCountry: string | null;
    schengenEntries: number;
    schengenExits: number;
    daysUsedInSchengen: number;
    daysRemaining: number;
    tripStartDate: number | null;
  }> {
    // Get current location (always available)
    const currentLocation = await this.getCurrentLocation();
    
    const activeTrip = await this.getLastActiveTrip();
    const now = Date.now();
    const past180Days = now - (180 * 24 * 60 * 60 * 1000);
    
    if (!activeTrip) {
      return {
        isInTrip: false,
        isTracking: false,
        currentCountry: currentLocation.country,
        schengenEntries: 0,
        schengenExits: 0,
        daysUsedInSchengen: 0,
        daysRemaining: 90,
        tripStartDate: null
      };
    }
    
    // Count Schengen entries and exits in the last 180 days
    const allTrips = await this.getTripHistory();
    let schengenEntries = 0;
    let schengenExits = 0;
    let totalDaysInSchengen = 0;
    
    // Count all trips within 180 days
    for (const trip of allTrips.trips) {
      if (trip.schengenEntryDate && trip.schengenEntryDate >= past180Days) {
        // Calculate days in Schengen for this trip
        const entryDate = trip.schengenEntryDate;
        const exitDate = trip.schengenExitDate || now;
        const days = (exitDate - entryDate) / (1000 * 60 * 60 * 24);
        totalDaysInSchengen += Math.floor(days);
      }
      
      // Count entries and exits by iterating through records and checking transitions
      for (let i = 0; i < trip.records.length; i++) {
        const currentRecord = trip.records[i];
        const previousRecord = i > 0 ? trip.records[i - 1] : null;
        
        // Only count records within 180 days
        if (currentRecord.entryDate >= past180Days) {
          // ENTRY: Current is Schengen, previous was non-Schengen (or first record)
          if (currentRecord.isSchengen && (!previousRecord || !previousRecord.isSchengen)) {
            schengenEntries++;
          }
          
          // EXIT: Current is non-Schengen, previous was Schengen
          if (!currentRecord.isSchengen && previousRecord && previousRecord.isSchengen) {
            schengenExits++;
          }
        }
      }
    }
    
    const daysRemaining = Math.max(0, 90 - totalDaysInSchengen);
    
    return {
      isInTrip: true,
      isTracking: true, // Will be updated by MainScreen based on LocationTrackingService
      currentCountry: currentLocation.country, // Always show real-time location
      schengenEntries,
      schengenExits,
      daysUsedInSchengen: totalDaysInSchengen,
      daysRemaining,
      tripStartDate: activeTrip.schengenEntryDate
    };
  }
}
