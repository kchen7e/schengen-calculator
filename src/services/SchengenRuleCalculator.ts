import type { CountryRecord } from '../types';

const DAY_MS = 24 * 60 * 60 * 1000;
const SCHENGEN_LIMIT_DAYS = 90;
const ROLLING_WINDOW_DAYS = 180;

function startOfUtcDay(timestamp: number): number {
  const date = new Date(timestamp);
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

export function calculateInclusiveCalendarDays(startTimestamp: number, endTimestamp: number): number {
  const startDay = startOfUtcDay(startTimestamp);
  const endDay = startOfUtcDay(endTimestamp);

  if (endDay < startDay) {
    return 0;
  }

  return Math.floor((endDay - startDay) / DAY_MS) + 1;
}

export function calculateSchengenDaysUsed(records: CountryRecord[], asOfTimestamp: number = Date.now()): number {
  const asOfDay = startOfUtcDay(asOfTimestamp);
  const windowStartDay = asOfDay - ((ROLLING_WINDOW_DAYS - 1) * DAY_MS);
  const schengenDays = new Set<number>();

  records
    .filter(record => record.isSchengen)
    .forEach(record => {
      const entryDay = Math.max(startOfUtcDay(record.entryDate), windowStartDay);
      const exitDay = Math.min(startOfUtcDay(record.exitDate ?? asOfTimestamp), asOfDay);

      for (let day = entryDay; day <= exitDay; day += DAY_MS) {
        schengenDays.add(day);
      }
    });

  return schengenDays.size;
}

export function calculateSchengenDaysRemaining(records: CountryRecord[], asOfTimestamp: number = Date.now()): number {
  return Math.max(0, SCHENGEN_LIMIT_DAYS - calculateSchengenDaysUsed(records, asOfTimestamp));
}
