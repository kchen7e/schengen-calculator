import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isInSchengenArea } from '../data/schengenData';
import type { TrackingData, LocationEntry, LocationExit, AsyncStorageKeys, BackgroundTaskEvent } from '../types';

// Background task name
export const BACKGROUND_LOCATION_TASK = 'background-location-task';

// Function to check Schengen status and log entries/exits
async function checkSchengenStatus(location: Location.LocationObject): Promise<void> {
  try {
    // Validate location data
    if (!location || !location.coords || 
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

    const schengenResult = isInSchengenArea(latitude, longitude);
    const currentlyInSchengen = schengenResult.inSchengen;
    const currentCountry = schengenResult.country;
    
    // Get previous status
    const previousStatus = await AsyncStorage.getItem('previousSchengenStatus');
    const wasInSchengen = previousStatus === 'true';
    
    // Get tracking data
    const trackingData = await AsyncStorage.getItem('schengenTrackingData' as AsyncStorageKeys);
    const data: TrackingData = trackingData ? JSON.parse(trackingData) : {
      entries: [],
      exits: [],
      startDate: null,
      isActive: false
    };
    
    if (!data.isActive) return;
    
    // Check for country change within Schengen area
    if (currentlyInSchengen && wasInSchengen) {
      // Get the last entry to see if we've moved to a different country
      const lastEntry = data.entries
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())[0];
      
      if (lastEntry && lastEntry.country !== currentCountry) {
        // We've moved to a different Schengen country
        console.log(`Country change detected: ${lastEntry.country} → ${currentCountry}`);
        
        // Add exit for previous country
        const exitEntry: LocationExit = {
          timestamp: new Date(Date.now() - 60000).toISOString(), // 1 minute ago
          latitude: lastEntry.latitude,
          longitude: lastEntry.longitude,
          address: `Left ${lastEntry.country}`,
          country: lastEntry.country
        };
        
        data.exits.push(exitEntry);
        
        // Add entry for new country
        const entryEntry: LocationEntry = {
          timestamp: new Date().toISOString(),
          latitude,
          longitude,
          address: `Entered ${currentCountry}`,
          country: currentCountry
        };
        
        data.entries.push(entryEntry);
        
        // Send notification
        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Country Change Detected',
            body: `Moved from ${lastEntry.country} to ${currentCountry}`,
            sound: true,
          },
          trigger: null,
        });
      }
      return; // No status change, still in Schengen
    }
    
    // Status change detected
    if (currentlyInSchengen !== wasInSchengen) {
      const timestamp = new Date().toISOString();
      const address = currentlyInSchengen 
        ? `Entered ${currentCountry || 'Schengen Area'}`
        : 'Exited Schengen Area';
      
      if (currentlyInSchengen) {
        // Entered Schengen area
        const entryEntry: LocationEntry = {
          timestamp,
          latitude,
          longitude,
          address,
          country: currentCountry
        };
        
        data.entries.push(entryEntry);
        
        // Send notification
        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Entered Schengen Area',
            body: `Welcome to ${currentCountry || 'the Schengen area'}!`,
            sound: true,
          },
          trigger: null,
        });
        
        console.log(`Entered Schengen: ${currentCountry}`);
      } else {
        // Exited Schengen area
        const exitEntry: LocationExit = {
          timestamp,
          latitude,
          longitude,
          address
        };
        
        data.exits.push(exitEntry);
        
        // Send notification
        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Exited Schengen Area',
            body: 'You have left the Schengen area.',
            sound: true,
          },
          trigger: null,
        });
        
        console.log('Exited Schengen area');
      }
      
      // Update status
      await AsyncStorage.setItem('previousSchengenStatus', currentlyInSchengen.toString());
    }
    
    // Save updated tracking data
    await AsyncStorage.setItem('schengenTrackingData' as AsyncStorageKeys, JSON.stringify(data));
    
  } catch (error) {
    console.error('Error checking Schengen status:', error);
  }
}

// Function to reverse geocode location (simplified)
async function reverseGeocodeLocation(latitude: number, longitude: number): Promise<string> {
  try {
    const result = await Location.reverseGeocodeAsync({ latitude, longitude });
    if (result && result.length > 0) {
      const location = result[0];
      return `${location.city || location.district || location.subregion || ''}, ${location.country || ''}`.trim();
    }
    return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
  } catch (error) {
    console.warn('Reverse geocoding failed:', error);
    return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
  }
}

// Function to calculate distance between two points (Haversine formula)
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c; // Distance in kilometers
}

// Function to filter significant location changes
function isSignificantLocationChange(
  newLat: number, 
  newLon: number, 
  lastLat: number, 
  lastLon: number,
  minimumDistance: number = 0.1 // 100 meters
): boolean {
  const distance = calculateDistance(newLat, newLon, lastLat, lastLon);
  return distance >= minimumDistance;
}

// Define background task
export function defineBackgroundTask(): void {
  TaskManager.defineTask(BACKGROUND_LOCATION_TASK, async ({ data, error }) => {
    if (error) {
      console.error('Background location task error:', error);
      return;
    }
    
    if (data && (data as any).locations) {
      const locations = (data as any).locations;
      console.log('Received background locations:', locations.length);
      
      // Process each location
      for (const location of locations) {
        await checkSchengenStatus(location as Location.LocationObject);
      }
    }
  });
}

// Function to stop tracking
export async function stopTracking(): Promise<void> {
  try {
    console.log('Stopping location tracking...');
    
    // Check if task is registered
    const isTaskRegistered = await TaskManager.isTaskRegisteredAsync(BACKGROUND_LOCATION_TASK);
    
    if (isTaskRegistered) {
      // Stop background location updates
      await Location.stopLocationUpdatesAsync(BACKGROUND_LOCATION_TASK);
      console.log('Background location tracking stopped');
    } else {
      console.log('Background task was not registered');
    }
    
    // Get current tracking data and mark as inactive
    const trackingData = await AsyncStorage.getItem('schengenTrackingData' as AsyncStorageKeys);
    if (trackingData) {
      const data: TrackingData = JSON.parse(trackingData);
      data.isActive = false;
      await AsyncStorage.setItem('schengenTrackingData' as AsyncStorageKeys, JSON.stringify(data));
    }
    
  } catch (error) {
    console.error('Error stopping tracking:', error);
    throw error;
  }
}

// Function to check if tracking is currently active
export async function isTrackingActive(): Promise<boolean> {
  try {
    const isTaskRegistered = await TaskManager.isTaskRegisteredAsync(BACKGROUND_LOCATION_TASK);
    const trackingData = await AsyncStorage.getItem('schengenTrackingData' as AsyncStorageKeys);
    
    if (!trackingData) return false;
    
    const data: TrackingData = JSON.parse(trackingData);
    return data.isActive && isTaskRegistered;
  } catch (error) {
    console.error('Error checking tracking status:', error);
    return false;
  }
}

// Function to get current tracking data
export async function getCurrentTrackingData(): Promise<TrackingData> {
  try {
    const trackingData = await AsyncStorage.getItem('schengenTrackingData' as AsyncStorageKeys);
    return trackingData ? JSON.parse(trackingData) : {
      entries: [],
      exits: [],
      startDate: null,
      isTracking: false,
      isActive: false
    };
  } catch (error) {
    console.error('Error getting tracking data:', error);
    return {
      entries: [],
      exits: [],
      startDate: null,
      isTracking: false,
      isActive: false
    };
  }
}
