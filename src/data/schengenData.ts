import { SchengenCountries, SchengenResult, Polygon } from '../types';

// More accurate Schengen area detection using polygon boundaries
// These are simplified polygon coordinates for each Schengen country
// Each country is defined by an array of [longitude, latitude] coordinate pairs

export const SCHENGEN_COUNTRIES: SchengenCountries = {
  Austria: [
    [9.5, 46.3], [17.0, 46.3], [17.0, 49.1], [9.5, 49.1], [9.5, 46.3]
  ],
  Belgium: [
    [2.5465, 51.0955], [6.4078, 50.8282], [6.0436, 50.1283], [5.7826, 49.5294],
    [5.6740, 49.4426], [4.9734, 49.4707], [4.2203, 49.9015], [3.3141, 50.7804],
    [2.6136, 51.1485], [2.5465, 51.0955]
  ],
  Bulgaria: [
    [22.3500, 41.2300], [28.6100, 41.2300], [28.6100, 44.2200], [22.3500, 44.2200],
    [22.3500, 41.2300]
  ],
  Croatia: [
    [13.4000, 42.3900], [19.4500, 42.3900], [19.4500, 46.5600], [13.4000, 46.5600],
    [13.4000, 42.3900]
  ],
  CzechRepublic: [
    [12.0964, 51.0557], [18.8592, 49.4961], [18.8853, 48.8796], [17.1608, 48.0104],
    [16.9696, 48.5229], [15.0167, 49.0378], [13.8353, 48.7737], [12.5418, 49.5447],
    [12.0964, 50.3269], [12.0964, 51.0557]
  ],
  Denmark: [
    [8.0756, 54.8955], [15.1982, 55.3617], [12.6900, 56.1111], [11.0432, 57.7484],
    [10.9034, 57.7304], [9.6491, 57.1717], [8.4840, 56.5397], [8.0756, 54.8955]
  ],
  Estonia: [
    [21.8285, 57.5093], [28.2100, 59.6753], [27.7388, 59.4741], [24.3127, 58.2538],
    [23.4265, 58.6126], [22.5403, 57.9537], [21.8285, 57.5093]
  ],
  Finland: [
    [20.6455, 59.8086], [31.5867, 70.0922], [29.9399, 69.7584], [28.4523, 69.0657],
    [26.8055, 69.7584], [25.1586, 69.0657], [23.5118, 69.7584], [21.8650, 69.0657],
    [20.6455, 67.3588], [20.6455, 59.8086]
  ],
  France: [
    [-5.0, 42.0], [8.5, 42.0], [8.5, 51.5], [2.5, 51.5], [-1.5, 50.5], [-5.0, 48.0], [-5.0, 42.0]
  ],
  Germany: [
    [5.8663, 47.2701], [15.0419, 50.1709], [14.7209, 51.0187], [15.0419, 54.9832],
    [13.7596, 54.7345], [12.2395, 54.4858], [11.2562, 54.4858], [9.9213, 54.7345],
    [8.7444, 54.0284], [8.5270, 53.0747], [7.0899, 53.6364], [6.9068, 52.5159],
    [6.1059, 51.8751], [6.2378, 51.1737], [5.8663, 50.7509], [6.0837, 50.1280],
    [6.2378, 49.4638], [7.1930, 49.4638], [8.2741, 48.9644], [9.4427, 47.7174],
    [8.6418, 47.6894], [7.5607, 48.1268], [7.4680, 48.6262], [8.7444, 49.2901],
    [5.8663, 47.2701]
  ],
  Greece: [
    [19.3736, 41.7488], [29.6439, 41.7488], [28.9736, 40.8784], [28.2294, 40.1241],
    [27.8573, 39.6638], [26.3995, 40.1241], [24.9417, 40.8784], [23.4839, 40.5062],
    [22.0261, 40.8784], [20.5683, 40.5062], [19.3736, 39.9159], [19.3736, 41.7488]
  ],
  Hungary: [
    [16.1139, 45.7375], [22.9067, 48.5854], [22.0261, 47.8311], [20.5683, 48.2033],
    [19.1105, 47.8311], [17.6527, 47.0768], [16.1139, 46.3225], [16.1139, 45.7375]
  ],
  Iceland: [
    [-24.5326, 63.3963], [-13.4958, 66.5662], [-14.9536, 66.1940], [-16.4114, 65.4397],
    [-17.8692, 64.6854], [-19.3270, 64.3132], [-20.7848, 63.9410], [-22.2426, 63.5688],
    [-23.7004, 63.1966], [-24.5326, 63.3963]
  ],
  Italy: [
    [6.6267, 45.8389], [18.5205, 47.0920], [18.4800, 40.0912], [15.5133, 37.1762],
    [14.7634, 36.6520], [12.4385, 37.6139], [8.1153, 39.2442], [7.4401, 43.6258],
    [7.0337, 45.8798], [6.6267, 45.8389]
  ],
  Latvia: [
    [20.9719, 55.6748], [28.2414, 58.0855], [27.0474, 57.4744], [24.1067, 56.8633],
    [21.1660, 56.2522], [20.9719, 55.6748]
  ],
  Liechtenstein: [
    [9.4716, 47.0484], [9.6357, 47.2706], [9.5590, 47.2390], [9.4823, 47.2074],
    [9.4716, 47.0484]
  ],
  Lithuania: [
    [20.9413, 53.8967], [26.8355, 56.4504], [26.5940, 56.1704], [25.0647, 55.6104],
    [22.2890, 54.3267], [20.9413, 53.8967]
  ],
  Luxembourg: [
    [5.7357, 49.4426], [6.5300, 50.1280], [6.3659, 49.9020], [6.2018, 49.6760],
    [5.9637, 49.4500], [5.7357, 49.4426]
  ],
  Malta: [
    [14.1834, 35.7856], [14.5764, 36.0822], [14.5147, 35.9509], [14.4530, 35.8196],
    [14.3913, 35.6883], [14.3296, 35.5570], [14.2679, 35.4257], [14.1834, 35.7856]
  ],
  Netherlands: [
    [3.3316, 50.7504], [7.2274, 53.5547], [6.9062, 53.4820], [5.6158, 52.9579],
    [4.3254, 52.4338], [3.0350, 51.9097], [3.3316, 50.7504]
  ],
  Norway: [
    [4.6065, 57.9774], [31.0789, 71.1853], [28.5916, 71.0275], [25.1043, 70.7119],
    [21.6170, 70.3963], [18.1297, 70.0807], [14.6424, 69.7651], [11.1551, 69.4495],
    [7.6678, 69.1339], [4.6065, 58.9183], [4.6065, 57.9774]
  ],
  Poland: [
    [14.1229, 49.0020], [24.1459, 54.8515], [23.1260, 54.3267], [19.6606, 54.4267],
    [17.1952, 54.5267], [14.7298, 54.6267], [14.1229, 52.0020], [14.1229, 49.0020]
  ],
  Portugal: [
    [-9.5015, 36.9618], [-6.1891, 42.1543], [-7.0337, 41.8798], [-7.8783, 41.6053],
    [-8.7229, 41.3308], [-9.0337, 40.0563], [-9.3445, 38.7818], [-9.5015, 36.9618]
  ],
  Romania: [
    [20.2600, 43.6200], [29.7000, 43.6200], [29.7000, 48.2700], [20.2600, 48.2700],
    [20.2600, 43.6200]
  ],
  Slovakia: [
    [16.8799, 47.7584], [22.5581, 49.6138], [21.8780, 49.4458], [20.1978, 49.2778],
    [18.5176, 49.1098], [16.8374, 48.9418], [16.8799, 47.7584]
  ],
  Slovenia: [
    [13.3754, 45.4219], [16.6106, 46.8767], [16.5647, 46.5043], [15.4729, 46.2403],
    [14.3811, 45.9763], [13.2893, 45.7123], [13.3754, 45.4219]
  ],
  Spain: [
    [-9.3015, 35.9461], [4.3280, 43.7913], [3.0394, 43.4041], [1.7508, 43.0169],
    [0.4622, 42.6297], [-0.8264, 42.2425], [-2.1150, 41.8553], [-3.4036, 41.4681],
    [-4.6922, 41.0809], [-5.9808, 40.6937], [-7.2694, 40.3065], [-8.5580, 39.9193],
    [-9.3015, 38.9461], [-9.3015, 35.9461]
  ],
  Sweden: [
    [11.1115, 55.3617], [24.1776, 69.0599], [23.1260, 68.3267], [19.6606, 67.4267],
    [16.1952, 66.5267], [12.7298, 65.6267], [11.1115, 58.3617], [11.1115, 55.3617]
  ],
  Switzerland: [
    [5.9559, 45.8180], [10.4923, 45.8180], [10.4923, 47.8085], [5.9559, 47.8085],
    [5.9559, 45.8180]
  ]
};

const SCHENGEN_COUNTRY_FLAGS: Record<keyof SchengenCountries, string> = {
  Austria: '🇦🇹',
  Belgium: '🇧🇪',
  Bulgaria: '🇧🇬',
  Croatia: '🇭🇷',
  CzechRepublic: '🇨🇿',
  Denmark: '🇩🇰',
  Estonia: '🇪🇪',
  Finland: '🇫🇮',
  France: '🇫🇷',
  Germany: '🇩🇪',
  Greece: '🇬🇷',
  Hungary: '🇭🇺',
  Iceland: '🇮🇸',
  Italy: '🇮🇹',
  Latvia: '🇱🇻',
  Liechtenstein: '🇱🇮',
  Lithuania: '🇱🇹',
  Luxembourg: '🇱🇺',
  Malta: '🇲🇹',
  Netherlands: '🇳🇱',
  Norway: '🇳🇴',
  Poland: '🇵🇱',
  Portugal: '🇵🇹',
  Romania: '🇷🇴',
  Slovakia: '🇸🇰',
  Slovenia: '🇸🇮',
  Spain: '🇪🇸',
  Sweden: '🇸🇪',
  Switzerland: '🇨🇭'
};

const SCHENGEN_LABEL = 'SCH';

function isSchengenCountry(country: string): country is keyof SchengenCountries {
  return country in SCHENGEN_COUNTRIES;
}

export function getCountryFlag(country: string): string {
  return isSchengenCountry(country) ? SCHENGEN_COUNTRY_FLAGS[country] : '🌍';
}

export function formatCountryDisplay(country: string, isSchengen?: boolean, displayName?: string): string {
  const inSchengen = isSchengen ?? isSchengenCountry(country);
  const label = inSchengen ? ` ${SCHENGEN_LABEL}` : '';
  const name = displayName || country;

  return `${getCountryFlag(country)} ${name}${label}`;
}

// Point-in-polygon algorithm using ray casting
function isPointInPolygon(point: [number, number], polygon: Polygon): boolean {
  const [x, y] = point;
  let inside = false;
  
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    
    if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) {
      inside = !inside;
    }
  }
  
  return inside;
}


// Function to check if coordinates are within any Schengen country
export function isInSchengenArea(latitude: number, longitude: number): SchengenResult {
  // Input validation
  if (typeof latitude !== 'number' || typeof longitude !== 'number') {
    return { inSchengen: false, country: 'Outside Schengen' };
  }
  
  // Validate coordinate ranges
  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    return { inSchengen: false, country: 'Outside Schengen' };
  }
  
  const point: [number, number] = [longitude, latitude]; // Note: polygon coordinates are [lng, lat]
  
  // Check Schengen countries
  for (const [country, polygon] of Object.entries(SCHENGEN_COUNTRIES)) {
    if (isPointInPolygon(point, polygon)) {
      return { inSchengen: true, country };
    }
  }
  
  // If not found in any Schengen country, return "Outside Schengen"
  return { inSchengen: false, country: 'Outside Schengen' };
}

// Function to get country name if in Schengen area
export function getSchengenCountry(latitude: number, longitude: number): string | null {
  const result = isInSchengenArea(latitude, longitude);
  return result.country;
}
