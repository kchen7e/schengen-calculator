import {
  calculateInclusiveCalendarDays,
  calculateSchengenDaysRemaining,
  calculateSchengenDaysUsed
} from '../src/services/SchengenRuleCalculator';
import type { CountryRecord } from '../src/types';

function utcDate(date: string): number {
  return new Date(`${date}T12:00:00.000Z`).getTime();
}

function schengenRecord(country: string, entryDate: string, exitDate: string | null): CountryRecord {
  return {
    country,
    entryDate: utcDate(entryDate),
    exitDate: exitDate ? utcDate(exitDate) : null,
    isSchengen: true
  };
}

function outsideRecord(country: string, entryDate: string, exitDate: string | null): CountryRecord {
  return {
    country,
    entryDate: utcDate(entryDate),
    exitDate: exitDate ? utcDate(exitDate) : null,
    isSchengen: false
  };
}

function expectEqual(name: string, actual: number, expected: number): void {
  if (actual !== expected) {
    throw new Error(`${name}: expected ${expected}, got ${actual}`);
  }

  console.log(`ok - ${name}: ${actual}`);
}

expectEqual(
  'same-day entry and exit counts as 1 day',
  calculateInclusiveCalendarDays(utcDate('2026-01-01'), utcDate('2026-01-01')),
  1
);

expectEqual(
  'entry and exit dates are both counted',
  calculateSchengenDaysUsed([schengenRecord('France', '2026-01-01', '2026-01-10')], utcDate('2026-01-10')),
  10
);

expectEqual(
  'non-Schengen records do not count',
  calculateSchengenDaysUsed([
    outsideRecord('United Kingdom', '2026-01-01', '2026-01-05'),
    schengenRecord('France', '2026-01-06', '2026-01-10')
  ], utcDate('2026-01-10')),
  5
);

expectEqual(
  'overlapping Schengen country records do not double count days',
  calculateSchengenDaysUsed([
    schengenRecord('France', '2026-01-01', '2026-01-10'),
    schengenRecord('Germany', '2026-01-10', '2026-01-15')
  ], utcDate('2026-01-15')),
  15
);

expectEqual(
  'old Schengen days fall out of the 180-day rolling window',
  calculateSchengenDaysUsed([schengenRecord('Spain', '2026-01-01', '2026-01-30')], utcDate('2026-07-30')),
  0
);

expectEqual(
  'only the overlapping part of an old stay counts in the rolling window',
  calculateSchengenDaysUsed([schengenRecord('Italy', '2026-01-01', '2026-01-30')], utcDate('2026-06-29')),
  30
);

expectEqual(
  '90 used days leaves 0 remaining',
  calculateSchengenDaysRemaining([schengenRecord('Germany', '2026-01-01', '2026-03-31')], utcDate('2026-03-31')),
  0
);

expectEqual(
  '89 used days leaves 1 remaining',
  calculateSchengenDaysRemaining([schengenRecord('Germany', '2026-01-01', '2026-03-30')], utcDate('2026-03-30')),
  1
);
