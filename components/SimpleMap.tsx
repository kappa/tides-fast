import React, { useRef, useState } from 'react';
import { MAP_IMAGE_URL } from '../constants';
import { Coordinates } from '../types';

interface SimpleMapProps {
  onSelectLocation: (coords: Coordinates) => void;
}

const SimpleMap: React.FC<SimpleMapProps> = ({ onSelectLocation }) => {
  const mapRef = useRef<HTMLImageElement>(null);
  const [pin, setPin] = useState<{ x: number, y: number } | null>(null);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mapRef.current) return;

    const rect = mapRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const width = rect.width;
    const height = rect.height;

    // Simple Equirectangular projection approximation
    // Lat: +90 (top) to -90 (bottom)
    // Lng: -180 (left) to +180 (right)
    
    const lat = 90 - (y / height) * 180;
    const lng = (x / width) * 360 - 180;

    setPin({ x, y });
    onSelectLocation({ lat, lng });
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-slate-600 relative group cursor-crosshair" onClick={handleClick}>
       {/* Overlay text for instruction */}
       <div className="absolute top-2 left-2 bg-slate-900/80 px-2 py-1 rounded text-xs text-slate-300 pointer-events-none z-10">
          Click map to set location
       </div>

      <img 
        ref={mapRef}
        src={MAP_IMAGE_URL} 
        alt="World Map Selector" 
        className="w-full h-auto object-cover bg-slate-800 opacity-60 group-hover:opacity-100 transition-opacity duration-300"
      />
      
      {pin && (
        <div 
          className="absolute w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ left: pin.x, top: pin.y }}
        >
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[10px] px-1 rounded whitespace-nowrap">
            Selected
          </div>
        </div>
      )}
    </div>
  );
};

export default SimpleMap;
