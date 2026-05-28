import { formatCountryDisplay, isInSchengenArea } from '../src/data/schengenData';

type LocationCase = {
  name: string;
  latitude: number;
  longitude: number;
  inSchengen: boolean;
  country: string;
};

const cases: LocationCase[] = [
  { name: 'London', latitude: 51.5074, longitude: -0.1278, inSchengen: false, country: 'Outside Schengen' },
  { name: 'Paris', latitude: 48.8566, longitude: 2.3522, inSchengen: true, country: 'France' },
  { name: 'Berlin', latitude: 52.5200, longitude: 13.4050, inSchengen: true, country: 'Germany' },
  { name: 'Zurich', latitude: 47.3769, longitude: 8.5417, inSchengen: true, country: 'Switzerland' },
  { name: 'Rome', latitude: 41.9028, longitude: 12.4964, inSchengen: true, country: 'Italy' },
  { name: 'Zagreb', latitude: 45.8150, longitude: 15.9819, inSchengen: true, country: 'Croatia' },
  { name: 'Sofia', latitude: 42.6977, longitude: 23.3219, inSchengen: true, country: 'Bulgaria' },
  { name: 'Bucharest', latitude: 44.4268, longitude: 26.1025, inSchengen: true, country: 'Romania' }
];

cases.forEach(testCase => {
  const result = isInSchengenArea(testCase.latitude, testCase.longitude);

  if (result.inSchengen !== testCase.inSchengen || result.country !== testCase.country) {
    throw new Error(
      `${testCase.name}: expected ${testCase.country}/${testCase.inSchengen}, got ${result.country}/${result.inSchengen}`
    );
  }

  console.log(`ok - ${testCase.name}: ${formatCountryDisplay(result.country ?? 'Outside Schengen', result.inSchengen)}`);
});
