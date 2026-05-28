/**
 * Date utilities for handling UTC storage and local display
 * All dates are stored in UTC (ISO strings) and displayed in local time
 */

/**
 * Get current UTC date as ISO string
 */
export function getCurrentUtcDate(): string {
  return new Date().toISOString();
}

/**
 * Format a UTC date string for local display
 */
export function formatLocalDate(utcDateString: string): string {
  const date = new Date(utcDateString);
  return date.toLocaleDateString();
}

/**
 * Format a UTC date string for local date and time display
 */
export function formatLocalDateTime(utcDateString: string): string {
  const date = new Date(utcDateString);
  return date.toLocaleString();
}

/**
 * Format a UTC date string for local time display only
 */
export function formatLocalTime(utcDateString: string): string {
  const date = new Date(utcDateString);
  return date.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
}

/**
 * Calculate days difference between two UTC date strings
 */
export function calculateDaysDifference(startUtc: string, endUtc: string): number {
  const start = new Date(startUtc);
  const end = new Date(endUtc);
  const diffMs = end.getTime() - start.getTime();
  const diffDays = diffMs / (1000 * 3600 * 24);
  
  // Only round up if the difference is at least 0.1 days (2.4 hours)
  // This prevents same-day comparisons from counting as 1 day
  return diffDays >= 0.1 ? Math.ceil(diffDays) : 0;
}

/**
 * Calculate Schengen days used between two UTC date strings
 * For Schengen calculations, entry day counts as day 1
 */
export function calculateSchengenDaysUsed(startUtc: string, endUtc: string): number {
  const start = new Date(startUtc);
  const end = new Date(endUtc);
  const startDay = Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate());
  const endDay = Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate());
  
  if (endDay < startDay) {
    return 0;
  }

  return Math.floor((endDay - startDay) / (1000 * 3600 * 24)) + 1;
}

/**
 * Calculate days since a UTC date string
 */
export function calculateDaysSince(utcDateString: string): number {
  const start = new Date(utcDateString);
  const now = new Date();
  return Math.ceil((now.getTime() - start.getTime()) / (1000 * 3600 * 24));
}

/**
 * Get a date N days ago as UTC ISO string
 */
export function getDaysAgoUtc(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

/**
 * Check if a UTC date string is within the last N days
 */
export function isWithinLastDays(utcDateString: string, days: number): boolean {
  const date = new Date(utcDateString);
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  return date >= cutoff;
}

/**
 * Convert a UTC date string to Date object
 */
export function parseUtcDate(utcDateString: string): Date {
  return new Date(utcDateString);
}

/**
 * Format date for trip history display (local timezone)
 */
export function formatTripDate(utcDateString: string): string {
  return formatLocalDate(utcDateString);
}

/**
 * Format timestamp for entry/exit history display (local timezone)
 */
export function formatEventTimestamp(utcDateString: string): string {
  return formatLocalDateTime(utcDateString);
}
