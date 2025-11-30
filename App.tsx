
import React, { useState } from 'react';
import { fetchTideData } from './services/tides';
import { TideData, Coordinates } from './types';
import TideChart from './components/TideChart';
import LoadingWave from './components/LoadingWave';
import SimpleMap from './components/SimpleMap';
import GroundingSources from './components/GroundingSources';

// Helper to format height string to target unit
const formatHeight = (heightStr: string, targetUnit: 'ft' | 'm') => {
  const match = heightStr.match(/([\d\.\-]+)\s*(ft|m|feet|meters|cm)?/i);
  if (!match) return heightStr;
  
  let val = parseFloat(match[1]);
  const sourceUnit = (match[2] || '').toLowerCase();
  
  // Normalize to meters
  if (sourceUnit.startsWith('f')) { // feet
      val = val / 3.28084;
  } else if (sourceUnit === 'cm') {
      val = val / 100;
  }
  
  if (targetUnit === 'ft') {
      return `${(val * 3.28084).toFixed(1)}ft`;
  }
  return `${val.toFixed(2)}m`;
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<TideData | null>(null);
  const [locationInput, setLocationInput] = useState('');
  const [showMap, setShowMap] = useState(false);
  const [unit, setUnit] = useState<'ft' | 'm'>('ft');

  const handleSearch = async (query: string) => {
    if (!query) return;
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await fetchTideData(query);
      setData(result);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to fetch tide data. Please try again or be more specific with the location.");
    } finally {
      setLoading(false);
    }
  };

  const handleGeolocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const query = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
        setLocationInput(query);
        handleSearch(query);
      },
      (err) => {
        setLoading(false);
        setError("Unable to retrieve your location. Please check permissions.");
      }
    );
  };

  const handleMapSelect = (coords: Coordinates) => {
    const query = `${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`;
    setLocationInput(query);
    setShowMap(false);
    handleSearch(query);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-950 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <header className="mb-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-500">
              TideWatch AI
            </h1>
            <p className="text-slate-400 mt-2">Real-time tides & supertide predictions</p>
          </div>
          <div className="mt-4 md:mt-0 hidden md:block text-right text-xs text-slate-500">
            Data provided by NOAA & OSM
          </div>
        </header>

        {/* Control Panel */}
        <div className="glass-panel rounded-2xl p-6 mb-8 shadow-2xl shadow-cyan-900/20">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(locationInput)}
                placeholder="Enter US city, beach, or coordinates..."
                className="w-full bg-slate-900/50 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
              />
              <button 
                onClick={() => handleSearch(locationInput)}
                className="absolute right-2 top-2 bottom-2 px-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium transition-colors"
              >
                Search
              </button>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleGeolocation}
                className="flex items-center gap-2 px-4 py-3 bg-slate-700 hover:bg-slate-600 text-cyan-300 rounded-xl font-medium transition-colors border border-slate-600"
                title="Use My Location"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="hidden sm:inline">My Location</span>
              </button>
              
              <button
                onClick={() => setShowMap(!showMap)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-colors border border-slate-600 ${showMap ? 'bg-cyan-900/50 text-cyan-200 border-cyan-500' : 'bg-slate-700 hover:bg-slate-600 text-cyan-300'}`}
                title="Pick on Map"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.806-.984A11.966 11.966 0 0015 7m0 13V7" />
                </svg>
                <span className="hidden sm:inline">Map</span>
              </button>

              {/* Unit Toggle */}
              <div className="flex bg-slate-900/50 rounded-xl p-1 border border-slate-600">
                <button 
                  onClick={() => setUnit('ft')}
                  className={`px-3 py-2 rounded-lg text-sm font-bold transition-all ${unit === 'ft' ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  FT
                </button>
                <button 
                  onClick={() => setUnit('m')}
                  className={`px-3 py-2 rounded-lg text-sm font-bold transition-all ${unit === 'm' ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  M
                </button>
              </div>
            </div>
          </div>

          {/* Map Expandable Section */}
          {showMap && (
            <div className="mt-4 animate-fadeIn">
              <SimpleMap onSelectLocation={handleMapSelect} />
            </div>
          )}
        </div>

        {/* Content Area */}
        {loading && <LoadingWave />}

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-200 p-4 rounded-xl text-center">
            {error}
          </div>
        )}

        {!loading && !error && !data && (
          <div className="text-center text-slate-500 py-12">
            <svg className="w-16 h-16 mx-auto mb-4 opacity-20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
              <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
            </svg>
            <p>Enter a US coastal location to see the NOAA tide forecast.</p>
          </div>
        )}

        {/* Data Display */}
        {!loading && data && (
          <div className="space-y-6">
            
            {/* Today's Tides Card */}
            <div className="glass-panel rounded-2xl p-6 shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <svg className="w-32 h-32 text-cyan-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 22h20L12 2zm0 3.5L18.5 19H5.5L12 5.5z"/></svg>
              </div>
              
              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-white mb-1">{data.locationName}</h2>
                <p className="text-cyan-400 text-sm mb-6 uppercase tracking-wider">Today's Forecast</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* List View */}
                  <div className="space-y-4">
                     {data.today.map((tide, index) => (
                       <div key={index} className="flex items-center justify-between bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                          <div className="flex items-center gap-3">
                            <span className={`p-2 rounded-full ${tide.type === 'High' ? 'bg-cyan-500/20 text-cyan-300' : 'bg-indigo-500/20 text-indigo-300'}`}>
                               {tide.type === 'High' ? (
                                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                               ) : (
                                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                               )}
                            </span>
                            <span className="font-semibold text-white">{tide.time}</span>
                          </div>
                          <div className="text-right">
                             <div className="text-sm text-slate-400">{tide.type} Tide</div>
                             <div className="font-mono text-cyan-200">{formatHeight(tide.height, unit)}</div>
                          </div>
                       </div>
                     ))}
                  </div>

                  {/* Chart View */}
                  <div className="min-h-[200px] bg-slate-900/30 rounded-lg p-2 border border-slate-700/50">
                    <TideChart events={data.today} unit={unit} />
                  </div>
                </div>
              </div>
            </div>

            {/* Supertides Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* High Supertide Card */}
              <div className="glass-panel rounded-2xl p-6 shadow-xl border-l-4 border-l-purple-500 flex flex-col justify-between">
                <div>
                   <h3 className="text-lg font-bold text-purple-200 flex items-center gap-2 mb-2">
                     <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                     Next King Tide
                   </h3>
                   <p className="text-slate-400 text-sm mb-4">{data.nextHighSupertide.description}</p>
                </div>
                
                <div className="bg-purple-900/30 p-4 rounded-xl border border-purple-500/30 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-purple-300 uppercase tracking-widest">Date</div>
                      <div className="text-xl font-bold text-white">{data.nextHighSupertide.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-purple-300 uppercase tracking-widest">Height</div>
                      <div className="text-xl font-bold text-purple-100">{formatHeight(data.nextHighSupertide.height, unit)}</div>
                    </div>
                 </div>
              </div>

              {/* Low Supertide Card */}
              <div className="glass-panel rounded-2xl p-6 shadow-xl border-l-4 border-l-emerald-500 flex flex-col justify-between">
                <div>
                   <h3 className="text-lg font-bold text-emerald-200 flex items-center gap-2 mb-2">
                     <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" /></svg>
                     Next Minus Tide
                   </h3>
                   <p className="text-slate-400 text-sm mb-4">{data.nextLowSupertide.description}</p>
                </div>
                
                <div className="bg-emerald-900/30 p-4 rounded-xl border border-emerald-500/30 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-emerald-300 uppercase tracking-widest">Date</div>
                      <div className="text-xl font-bold text-white">{data.nextLowSupertide.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-emerald-300 uppercase tracking-widest">Height</div>
                      <div className="text-xl font-bold text-emerald-100">{formatHeight(data.nextLowSupertide.height, unit)}</div>
                    </div>
                 </div>
              </div>

            </div>

            <GroundingSources sources={data.sources} />
            
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
