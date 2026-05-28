import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isInSchengenArea } from '../data/schengenData';
import { getLanguageStrings } from '../data/languageData';
import { getSettings } from './SettingsService';
import { TripService } from './TripService';

// Background task name
export const BACKGROUND_LOCATION_TASK = 'background-location-task';
const TRACKING_ACTIVE_KEY = 'tracking_active';

// Tracking state
let isCurrentlyTracking = false;

async function setTrackingActive(active: boolean): Promise<void> {
  isCurrentlyTracking = active;
  await AsyncStorage.setItem(TRACKING_ACTIVE_KEY, active ? 'true' : 'false');
}

async function getTrackingActive(): Promise<boolean> {
  try {
    const storedValue = await AsyncStorage.getItem(TRACKING_ACTIVE_KEY);
    isCurrentlyTracking = storedValue === 'true';
  } catch (error) {
    console.warn('Failed to read tracking state:', error);
  }

  return isCurrentlyTracking;
}

// Function to process location - always update current location, only process trips when tracking
async function processLocation(location: Location.LocationObject): Promise<void> {
  try {
    // Validate location data
    if (!location?.coords || 
        typeof location.coords.latitude !== 'number' || 
        typeof location.coords.longitude !== 'number') {
      console.warn('Invalid location data received:', location);
      return;
    }

    const { latitude, longitude } = location.coords;
    
    // Additional validation for coordinate ranges
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      console.warn('Invalid coordinate values:', { latitude, longitude });
      return;
    }

    console.log(`\n🌍 Processing location: ${latitude}, ${longitude}`);
    
    const schengenResult = isInSchengenArea(latitude, longitude);
    const currentlyInSchengen = schengenResult.inSchengen;
    const currentCountry = schengenResult.country;
    
    console.log(`📍 Location result: inSchengen=${currentlyInSchengen}, country=${currentCountry || 'Unknown'}`);
    
    // Get previous location to detect changes
    const previousLocation = await TripService.getCurrentLocation();
    const locationChanged = previousLocation.country !== currentCountry;
    
    console.log(`📊 Previous location: ${previousLocation.country || 'None'}`);
    console.log(`🔄 Location changed: ${locationChanged}`);
    const trackingActive = await getTrackingActive();
    console.log(`🎯 Tracking active: ${trackingActive}`);
    
    // ALWAYS update current location regardless of tracking status
    const locationToStore = currentCountry || 'Outside Schengen';
    await TripService.updateCurrentLocation(locationToStore, currentlyInSchengen);
    console.log(`✅ Updated current location storage: ${locationToStore}`);

    // Only process trip data if tracking is active
    if (!trackingActive) {
      console.log('⏸️  Tracking not active, skipping trip processing');
      return;
    }

    console.log('🚀 Tracking is active, checking if we need to process trip data...');
    
    // Check if we need to process location
    const activeTrip = await TripService.getLastActiveTrip();
    const isFirstLocationForTrip = activeTrip && activeTrip.records.length === 0;
    
    // Check if we need to add a new record (last record has exit date)
    const needsNewRecord = activeTrip && activeTrip.records.length > 0 && 
                          activeTrip.records[activeTrip.records.length - 1].exitDate !== null;
    
    if (locationChanged || isFirstLocationForTrip || needsNewRecord) {
      const reason = locationChanged ? 'location change' : 
                    isFirstLocationForTrip ? 'first location for new trip' : 
                    'resuming trip - need new record';
      
      if (currentCountry) {
        console.log(`🔀 Processing ${reason}: ${previousLocation.country} → ${currentCountry}`);
        await TripService.processLocationChange(currentCountry, currentlyInSchengen);
      } else {
        // Handle non-Schengen locations (Unknown country)
        console.log(`🔀 Processing ${reason} to non-Schengen: ${previousLocation.country} → Outside Schengen`);
        await TripService.processLocationChange('Outside Schengen', false);
      }
    } else {
      console.log(`⭐ No processing needed - same location and already have active record`);
    }
    
  } catch (error) {
    console.warn('Error processing location:', error);
  }
}


// Define background task
export function defineBackgroundTask(): void {
  try {
    console.log('Defining background task:', BACKGROUND_LOCATION_TASK);
    
    // Check if task is already defined
    if (TaskManager.isTaskDefined(BACKGROUND_LOCATION_TASK)) {
      console.log('Background task already defined, skipping...');
      return;
    }
    
    TaskManager.defineTask(BACKGROUND_LOCATION_TASK, async ({ data, error }) => {
      console.log('Background task executed');
      
      if (error) {
        console.log('Background location task error (expected in simulator):', (error as unknown as Error).message);
        console.log('Background task error - trying to get fresh location...');
        try {
          const freshLocation = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.High,
          });
          console.log('Got fresh location:', freshLocation.coords);
          await processLocation(freshLocation);
        } catch (freshError) {
          console.log('Failed to get fresh location (simulator limitation):', (freshError as unknown as Error).message);
        }
        return;
      }
      
      if (data && (data as any).locations) {
        const locations = (data as any).locations;
        console.log('Received background locations:', locations.length);
        
        // Process each location
        for (const location of locations) {
          await processLocation(location as Location.LocationObject);
        }
      } else {
        // No location data, try to get current location
        console.log('No location data in background task - getting current location...');
        try {
          const currentLocation = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.High,
          });
          console.log('Got current location:', currentLocation.coords);
          await processLocation(currentLocation);
        } catch (getCurrentError) {
          console.log('Failed to get current location in background task (simulator issue):', (getCurrentError as unknown as Error).message);
        }
      }
    });
    
    console.log('Background task defined successfully');
  } catch (error) {
    console.error('Error defining background task:', error);
    // Don't throw - just log and continue
  }
}

// Start continuous location monitoring (always running)
export async function startLocationMonitoring(): Promise<void> {
  try {
    console.log('Starting continuous location monitoring...');
    
    // Always ensure background task is defined (TaskManager handles duplicates)
    defineBackgroundTask();
    
    // Request location permissions
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      console.error('Foreground location permission not granted');
      return;
    }
    
    const backgroundStatus = await Location.requestBackgroundPermissionsAsync();
    if (backgroundStatus.status !== 'granted') {
      console.warn('Background location permission not granted, monitoring may be limited');
    }
    
    // Battery-aware tracking: enough to catch border/country changes without minute-by-minute GPS polling.
    const isRunning = await Location.hasStartedLocationUpdatesAsync(BACKGROUND_LOCATION_TASK);
    if (!isRunning) {
      const settings = await getSettings();
      const strings = getLanguageStrings(settings.language);
      await Location.startLocationUpdatesAsync(BACKGROUND_LOCATION_TASK, {
        accuracy: Location.Accuracy.Balanced,
        timeInterval: 900000,
        distanceInterval: 5000,
        deferredUpdatesInterval: 900000,
        pausesUpdatesAutomatically: true,
        showsBackgroundLocationIndicator: false,
        foregroundService: {
          notificationTitle: strings.schengenCalculator,
          notificationBody: strings.monitoringSchengenBorderCrossings,
          killServiceOnDestroy: false,
        },
      });
      console.log('Battery-aware location tracking started');
    } else {
      console.log('Battery-aware location tracking already running');
    }
    
    // Immediately get and process current location
    console.log('Getting initial location...');
    try {
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      console.log('Initial location obtained:', currentLocation.coords);
      
      // Process the current location immediately
      await processLocation(currentLocation);
      console.log('Initial location processed');
    } catch (locationError) {
      console.warn('Failed to get initial location:', locationError);
    }
  } catch (error) {
    console.error('Error starting location monitoring:', error);
    throw error;
  }
}

// Function to start trip tracking (separate from location monitoring)
export async function startTracking(): Promise<void> {
  try {
    console.log('Starting trip tracking...');
    
    // Ensure location monitoring is running
    await startLocationMonitoring();
    
    // Persist tracking state so background task callbacks keep recording after app restarts.
    await setTrackingActive(true);
    
    // Get or create active trip
    let activeTrip = await TripService.getLastActiveTrip();
    if (!activeTrip) {
      // Check if we have a recent trip within 180 days that we can continue
      const recentTrip = await TripService.getLastRecentTrip();
      if (recentTrip) {
        console.log('Continuing recent trip within 180 days');
        activeTrip = recentTrip;
        // Remove schengenExitDate if it exists to make it active again
        activeTrip.schengenExitDate = null;
        await TripService.saveTrip(activeTrip);
      } else {
        console.log('Creating new trip');
        activeTrip = TripService.createNewTrip();
        await TripService.saveTrip(activeTrip);
      }
    } else {
      console.log('Using existing active trip with ID:', activeTrip.id);
    }
    
    console.log('Trip tracking started/continued with trip ID:', activeTrip.id);
    
    // Process current location immediately for trip tracking
    try {
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      await processLocation(currentLocation);
    } catch (locationError) {
      console.warn('Failed to get initial location for trip tracking:', locationError);
    }
    
  } catch (error) {
    console.error('Error starting trip tracking:', error);
    throw error;
  }
}

// Function to stop tracking
export async function stopTracking(): Promise<void> {
  try {
    console.log('Stopping location tracking...');
    
    await setTrackingActive(false);
    
    // Try to stop background location updates (ignore if not running)
    try {
      await Location.stopLocationUpdatesAsync(BACKGROUND_LOCATION_TASK);
      console.log('Background location tracking stopped');
    } catch (stopError) {
      console.log('Background location was not running or failed to stop:', (stopError as Error).message);
    }
    
    // Close any active records and set schengenExitDate if needed
    const activeTrip = await TripService.getLastActiveTrip();
    if (activeTrip) {
      const lastRecord = activeTrip.records[activeTrip.records.length - 1];
      const now = Date.now();
      
      // If last record is still active (no exit date), close it
      if (lastRecord && lastRecord.exitDate === null) {
        lastRecord.exitDate = now;
        activeTrip.schengenExitDate = now;
        await TripService.saveTrip(activeTrip);
        console.log('Closed active country record on stop');
      }
    }
    
  } catch (error) {
    console.error('Error stopping tracking:', error);
    throw error;
  }
}

// Function to check if tracking is currently active
export async function isTrackingActive(): Promise<boolean> {
  return getTrackingActive();
}

// Function to manually check and process current location (for testing)
export async function checkCurrentLocationNow(): Promise<void> {
  try {
    console.log('Manually checking current location...');
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      throw new Error('Location permission not granted');
    }

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

    console.log('Current location obtained:', location.coords);
    
    // Process the current location through the same logic as background tracking
    await processLocation(location);
  } catch (error) {
    console.error('Error checking current location:', error);
    throw error;
  }
}

defineBackgroundTask();
