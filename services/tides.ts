
import { TideData, TideEvent, TideType, SupertideEvent } from '../types';
import { STATION_DATABASE, Station } from './stationDatabase';

const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org/search';
const NOAA_API_BASE = 'https://api.tidesandcurrents.noaa.gov/api/prod/datagetter';

/**
 * Geocode a location string to coordinates using OpenStreetMap Nominatim
 */
async function geocodeLocation(query: string): Promise<{ lat: number; lng: number; name: string } | null> {
  try {
    const url = `${NOMINATIM_BASE_URL}?q=${encodeURIComponent(query)}&format=json&limit=1`;
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'TideWatchAI/1.0'
      }
    });
    const data = await response.json();

    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
        name: data[0].display_name.split(',')[0]
      };
    }
    return null;
  } catch (error) {
    console.error("Geocoding failed:", error);
    return null;
  }
}

/**
 * Find the nearest NOAA station to the given coordinates
 * Uses the local STATION_DATABASE for instant, reliable lookups without network requests.
 */
function findNearestStation(lat: number, lng: number): { station: Station; distance: number } | null {
  let minDistanceSq = Infinity;
  let nearest: Station | null = null;

  // Pre-calculate cosine for longitude correction at this latitude
  const latRad = lat * (Math.PI / 180);
  const cosLat = Math.cos(latRad);

  for (const station of STATION_DATABASE) {
    const dLat = lat - station.lat;
    const dLng = (lng - station.lng) * cosLat; // Correct for longitude shrinking
    const distSq = dLat * dLat + dLng * dLng;

    if (distSq < minDistanceSq) {
      minDistanceSq = distSq;
      nearest = station;
    }
  }

  if (!nearest) return null;

  // Approximate km conversion (1 deg ~ 111km)
  const distanceKm = Math.sqrt(minDistanceSq) * 111;

  return { station: nearest, distance: distanceKm };
}

/**
 * Fetch tides for today and supertides for the next year
 */
export const fetchTideData = async (query: string): Promise<TideData> => {
  let lat: number, lng: number, locName: string;

  // 1. Determine Coordinates
  const coordMatch = query.match(/^(-?\d+(\.\d+)?),\s*(-?\d+(\.\d+)?)$/);
  if (coordMatch) {
    lat = parseFloat(coordMatch[1]);
    lng = parseFloat(coordMatch[3]);
    locName = "Custom Location";
  } else {
    const geo = await geocodeLocation(query);
    if (!geo) throw new Error("Location not found.");
    lat = geo.lat;
    lng = geo.lng;
    locName = geo.name;
  }

  // 2. Find Nearest NOAA Station
  const result = findNearestStation(lat, lng);
  if (!result) throw new Error("No tide stations found.");
  
  // Warning if station is far (e.g., > 150km)
  if (result.distance > 150) {
    throw new Error(`No nearby NOAA tide station found. The closest one is ${Math.round(result.distance)}km away in ${result.station.name}. NOAA data is primarily for US coastal regions.`);
  }

  const station = result.station;

  // 3. Fetch Data from NOAA
  // We make two requests: Today (detailed) and Annual (High/Low for Supertides)
  // Direct calls to NOAA Data API are usually CORS-enabled.
  
  const now = new Date();
  const nextYear = new Date();
  nextYear.setFullYear(now.getFullYear() + 1);
  const beginDate = now.toISOString().split('T')[0].replace(/-/g, '');
  const endDate = nextYear.toISOString().split('T')[0].replace(/-/g, '');

  const urlToday = `${NOAA_API_BASE}?date=today&station=${station.id}&product=predictions&datum=MLLW&time_zone=lst_ldt&units=metric&interval=hilo&format=json`;
  const urlYear = `${NOAA_API_BASE}?begin_date=${beginDate}&end_date=${endDate}&station=${station.id}&product=predictions&datum=MLLW&time_zone=lst_ldt&units=metric&interval=hilo&format=json`;

  const [resToday, resYear] = await Promise.all([
    fetch(urlToday),
    fetch(urlYear)
  ]);

  const dataToday = await resToday.json();
  const dataYear = await resYear.json();

  if (dataToday.error) throw new Error(`NOAA API Error (Today): ${dataToday.error.message}`);
  // Note: DataYear might error if the range is too big for a single request in some contexts, 
  // but usually NOAA allows 1 year of H/L predictions.
  if (dataYear.error) throw new Error(`NOAA API Error (Yearly): ${dataYear.error.message}`);

  // 4. Process Today's Data
  const todayPredictions = dataToday.predictions || [];
  const todayEvents: TideEvent[] = todayPredictions.map((p: any) => ({
    time: formatNoaaTime(p.t),
    type: p.type === 'H' ? TideType.HIGH : TideType.LOW,
    height: `${parseFloat(p.v).toFixed(2)}m`,
    timestamp: new Date(p.t).getTime()
  }));

  // 5. Process Supertides (Next 365 Days)
  let maxHigh = -Infinity;
  let maxHighEvent = null;
  let minLow = Infinity;
  let minLowEvent = null;

  const annualPredictions = dataYear.predictions || [];

  for (const p of annualPredictions) {
    const val = parseFloat(p.v);
    if (p.type === 'H' && val > maxHigh) {
      maxHigh = val;
      maxHighEvent = p;
    }
    if (p.type === 'L' && val < minLow) {
      minLow = val;
      minLowEvent = p;
    }
  }

  const nextHighSupertide: SupertideEvent = {
    date: maxHighEvent ? formatNoaaDate(maxHighEvent.t) : "N/A",
    type: TideType.HIGH,
    height: maxHighEvent ? `${maxHigh.toFixed(2)}m` : "N/A",
    description: "Highest predicted astronomical tide of the year (King Tide)."
  };

  const nextLowSupertide: SupertideEvent = {
    date: minLowEvent ? formatNoaaDate(minLowEvent.t) : "N/A",
    type: TideType.LOW,
    height: minLowEvent ? `${minLow.toFixed(2)}m` : "N/A",
    description: "Lowest predicted astronomical tide of the year (Minus Tide)."
  };

  return {
    locationName: `${station.name} (near ${locName})`,
    today: todayEvents,
    nextHighSupertide,
    nextLowSupertide,
    sources: [
      { title: "NOAA Tides & Currents", uri: `https://tidesandcurrents.noaa.gov/stationhome.html?id=${station.id}` },
      { title: "OpenStreetMap", uri: "https://www.openstreetmap.org/" }
    ]
  };
};

// Helper: "2024-12-14 17:30" -> "5:30 PM"
function formatNoaaTime(isoStr: string) {
  const [_, timePart] = isoStr.split(' ');
  const [h, m] = timePart.split(':');
  let hour = parseInt(h, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12;
  hour = hour ? hour : 12;
  return `${hour}:${m} ${ampm}`;
}

// Helper: "2024-12-14 17:30" -> "2024-12-14"
function formatNoaaDate(isoStr: string) {
  return isoStr.split(' ')[0];
}
