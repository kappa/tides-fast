
export interface Station {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

// A curated "Database" of major NOAA Tide Prediction stations.
// This acts as a server-side cache that is bundled with the app to ensure reliability 
// and avoid CORS issues with the NOAA Metadata API.
export const STATION_DATABASE: Station[] = [
  // --- WEST COAST ---
  { id: '9447130', name: 'Seattle, WA', lat: 47.6019, lng: -122.339 },
  { id: '9444900', name: 'Port Townsend, WA', lat: 48.1120, lng: -122.759 },
  { id: '9443090', name: 'Neah Bay, WA', lat: 48.3700, lng: -124.607 },
  { id: '9449880', name: 'Friday Harbor, WA', lat: 48.5380, lng: -123.016 },
  { id: '9439040', name: 'Astoria, OR', lat: 46.1910, lng: -123.753 },
  { id: '9432780', name: 'Charleston, OR', lat: 43.3453, lng: -124.322 },
  { id: '9419750', name: 'Crescent City, CA', lat: 41.7450, lng: -124.183 },
  { id: '9418767', name: 'North Spit, Humboldt Bay, CA', lat: 40.7670, lng: -124.217 },
  { id: '9415020', name: 'Point Reyes, CA', lat: 37.9950, lng: -122.973 },
  { id: '9414290', name: 'San Francisco (Golden Gate), CA', lat: 37.8067, lng: -122.465 },
  { id: '9414750', name: 'Alameda, CA', lat: 37.7720, lng: -122.306 },
  { id: '9413450', name: 'Monterey, CA', lat: 36.6053, lng: -121.888 },
  { id: '9412110', name: 'Port San Luis, CA', lat: 35.1770, lng: -120.760 },
  { id: '9411340', name: 'Santa Barbara, CA', lat: 34.4070, lng: -119.692 },
  { id: '9410840', name: 'Santa Monica, CA', lat: 34.0080, lng: -118.500 },
  { id: '9410660', name: 'Los Angeles (Port), CA', lat: 33.7200, lng: -118.272 },
  { id: '9410230', name: 'La Jolla, CA', lat: 32.8670, lng: -117.257 },
  { id: '9410170', name: 'San Diego, CA', lat: 32.7140, lng: -117.175 },

  // --- EAST COAST ---
  { id: '8410140', name: 'Eastport, ME', lat: 44.9030, lng: -66.983 },
  { id: '8413320', name: 'Bar Harbor, ME', lat: 44.3920, lng: -68.205 },
  { id: '8418150', name: 'Portland, ME', lat: 43.6567, lng: -70.2467 },
  { id: '8443970', name: 'Boston, MA', lat: 42.3539, lng: -71.0503 },
  { id: '8447930', name: 'Woods Hole, MA', lat: 41.5230, lng: -70.672 },
  { id: '8449130', name: 'Nantucket, MA', lat: 41.2850, lng: -70.096 },
  { id: '8452660', name: 'Newport, RI', lat: 41.5050, lng: -71.326 },
  { id: '8461490', name: 'New London, CT', lat: 41.3530, lng: -72.090 },
  { id: '8467150', name: 'Bridgeport, CT', lat: 41.1730, lng: -73.182 },
  { id: '8510560', name: 'Montauk, NY', lat: 41.0480, lng: -71.960 },
  { id: '8518750', name: 'The Battery, New York, NY', lat: 40.7006, lng: -74.0142 },
  { id: '8531680', name: 'Sandy Hook, NJ', lat: 40.4670, lng: -74.009 },
  { id: '8534720', name: 'Atlantic City, NJ', lat: 39.3550, lng: -74.418 },
  { id: '8536110', name: 'Cape May, NJ', lat: 38.9680, lng: -74.960 },
  { id: '8557380', name: 'Lewes, DE', lat: 38.7830, lng: -75.120 },
  { id: '8570283', name: 'Ocean City, MD', lat: 38.3280, lng: -75.091 },
  { id: '8594900', name: 'Washington, DC', lat: 38.8730, lng: -77.022 },
  { id: '8638610', name: 'Sewells Point, VA', lat: 36.9470, lng: -76.330 },
  { id: '8651370', name: 'Duck, NC', lat: 36.1830, lng: -75.747 },
  { id: '8656483', name: 'Beaufort, NC', lat: 34.7200, lng: -76.670 },
  { id: '8658120', name: 'Wilmington, NC', lat: 34.2270, lng: -77.953 },
  { id: '8661070', name: 'Springmaid Pier, SC', lat: 33.6550, lng: -78.918 },
  { id: '8665530', name: 'Charleston, SC', lat: 32.7820, lng: -79.925 },
  { id: '8670870', name: 'Fort Pulaski (Savannah), GA', lat: 32.0350, lng: -80.902 },
  { id: '8720030', name: 'Fernandina Beach, FL', lat: 30.6720, lng: -81.465 },
  { id: '8720218', name: 'Mayport, FL', lat: 30.3970, lng: -81.428 },
  { id: '8721604', name: 'Trident Pier, FL', lat: 28.4150, lng: -80.593 },
  { id: '8723214', name: 'Virginia Key (Miami), FL', lat: 25.7314, lng: -80.1617 },
  { id: '8723970', name: 'Vaca Key, FL', lat: 24.7120, lng: -81.105 },
  { id: '8724580', name: 'Key West, FL', lat: 24.5508, lng: -81.8081 },
  
  // --- GULF COAST ---
  { id: '8725110', name: 'Naples, FL', lat: 26.1320, lng: -81.807 },
  { id: '8726384', name: 'Port Manatee, FL', lat: 27.6380, lng: -82.553 },
  { id: '8726520', name: 'St. Petersburg, FL', lat: 27.7600, lng: -82.627 },
  { id: '8726724', name: 'Clearwater Beach, FL', lat: 27.9780, lng: -82.832 },
  { id: '8728690', name: 'Apalachicola, FL', lat: 29.7270, lng: -84.982 },
  { id: '8729108', name: 'Panama City Beach, FL', lat: 30.2130, lng: -85.878 },
  { id: '8729840', name: 'Pensacola, FL', lat: 30.4070, lng: -87.213 },
  { id: '8735180', name: 'Dauphin Island, AL', lat: 30.2500, lng: -88.075 },
  { id: '8741533', name: 'Pascagoula, MS', lat: 30.3680, lng: -88.563 },
  { id: '8747437', name: 'Bay Waveland, MS', lat: 30.3270, lng: -89.330 },
  { id: '8760922', name: 'Pilots Station East, LA', lat: 28.9320, lng: -89.407 },
  { id: '8761724', name: 'Grand Isle, LA', lat: 29.2630, lng: -89.957 },
  { id: '8770613', name: 'Morgans Point, TX', lat: 29.6820, lng: -94.985 },
  { id: '8771450', name: 'Galveston Pier 21, TX', lat: 29.3100, lng: -94.7933 },
  { id: '8775870', name: 'Corpus Christi, TX', lat: 27.8030, lng: -97.390 },
  { id: '8779750', name: 'Padre Island, TX', lat: 26.2150, lng: -97.020 },
  { id: '8779770', name: 'Port Isabel, TX', lat: 26.0600, lng: -97.215 },

  // --- ALASKA ---
  { id: '9450460', name: 'Ketchikan, AK', lat: 55.3320, lng: -131.626 },
  { id: '9451054', name: 'Port Alexander, AK', lat: 56.2470, lng: -134.645 },
  { id: '9452210', name: 'Juneau, AK', lat: 58.2980, lng: -134.410 },
  { id: '9454050', name: 'Cordova, AK', lat: 60.5570, lng: -145.753 },
  { id: '9455500', name: 'Seldovia, AK', lat: 59.4380, lng: -151.720 },
  { id: '9455920', name: 'Anchorage, AK', lat: 61.2380, lng: -149.890 },
  { id: '9457292', name: 'Kodiak Island, AK', lat: 57.7320, lng: -152.512 },
  
  // --- HAWAII ---
  { id: '1611400', name: 'Nawiliwili, Kauai, HI', lat: 21.9540, lng: -159.356 },
  { id: '1612340', name: 'Honolulu, Oahu, HI', lat: 21.3070, lng: -157.867 },
  { id: '1612480', name: 'Mokuoloe, Oahu, HI', lat: 21.4320, lng: -157.790 },
  { id: '1615680', name: 'Kahului, Maui, HI', lat: 20.8950, lng: -156.477 },
  { id: '1617760', name: 'Hilo, Hawaii, HI', lat: 19.7300, lng: -155.053 },
  { id: '1619910', name: 'Sand Island, Midway, HI', lat: 28.2120, lng: -177.378 },
];
