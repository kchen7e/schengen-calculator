import { readFileSync, writeFileSync } from 'fs';

const DEVICE_ID = '209B7136-B0F6-445E-AE60-0E64671C5509';
const APP_ID = 'B1AB08FD-5EF7-4292-AEB3-71B38F0583DD';

const MANIFEST_PATH = `/Users/kchen/Library/Developer/CoreSimulator/Devices/${DEVICE_ID}/data/Containers/Data/Application/${APP_ID}/Library/Application Support/de.storm7e.schengencalculator/RCTAsyncLocalStorage_V1/manifest.json`;

const DAY = 1000 * 60 * 60 * 24;
const now = Date.now();

function daysAgo(n) {
  return now - n * DAY;
}

// Read current manifest
const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));

// Build test trips. Each trip has a schengenEntryDate (border entry) and
// optional schengenExitDate (border exit). Country records within a trip
// track movement inside Schengen.
const testTrips = [
  {
    id: `${daysAgo(30)}`,
    schengenEntryDate: daysAgo(30),
    schengenExitDate: daysAgo(20),
    records: [
      {
        country: 'Italy',
        entryDate: daysAgo(30),
        exitDate: daysAgo(25),
        isSchengen: true,
      },
      {
        country: 'Austria',
        entryDate: daysAgo(25),
        exitDate: daysAgo(20),
        isSchengen: true,
      },
    ],
  },
  {
    id: `${daysAgo(14)}`,
    schengenEntryDate: daysAgo(14),
    schengenExitDate: daysAgo(7),
    records: [
      {
        country: 'France',
        entryDate: daysAgo(14),
        exitDate: daysAgo(10),
        isSchengen: true,
      },
      {
        country: 'Switzerland',
        entryDate: daysAgo(10),
        exitDate: daysAgo(7),
        isSchengen: true,
      },
    ],
  },
  {
    id: `${daysAgo(5)}`,
    schengenEntryDate: daysAgo(5),
    schengenExitDate: null,
    records: [
      {
        country: 'Germany',
        entryDate: daysAgo(5),
        exitDate: daysAgo(3),
        isSchengen: true,
      },
      {
        country: 'Netherlands',
        entryDate: daysAgo(3),
        exitDate: null,
        isSchengen: true,
      },
    ],
  },
];

// Replace existing trips with test data
manifest.trip_history = JSON.stringify({ trips: testTrips });

// Set current location to match the last active trip
manifest.current_location = JSON.stringify({
  country: 'Netherlands',
  isSchengen: true,
  timestamp: now,
});

// Backup original
const backupPath = MANIFEST_PATH + '.backup';
writeFileSync(backupPath, JSON.stringify(JSON.parse(readFileSync(MANIFEST_PATH, 'utf8')), null, 2));

// Write updated manifest
writeFileSync(MANIFEST_PATH, JSON.stringify(manifest));
console.log('Seed data written. Backup at manifest.json.backup');
console.log(`Added ${testTrips.length} test trips`);
