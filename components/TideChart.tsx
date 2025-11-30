import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TideEvent } from '../types';

interface TideChartProps {
  events: TideEvent[];
  unit: 'ft' | 'm';
}

// Helper to convert "05:30 AM" to decimal hour for plotting (5.5)
const timeToDecimal = (timeStr: string) => {
  const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return 0;
  
  let [_, hours, minutes, period] = match;
  let h = parseInt(hours);
  let m = parseInt(minutes);
  
  if (period.toUpperCase() === 'PM' && h !== 12) h += 12;
  if (period.toUpperCase() === 'AM' && h === 12) h = 0;
  
  return h + m / 60;
};

// Helper to parse height string and convert to target unit number
const convertHeightToNumber = (heightStr: string, targetUnit: 'ft' | 'm') => {
    const match = heightStr.match(/([\d\.]+)\s*(ft|m|feet|meters|cm)?/i);
    if (!match) return 0;
    
    let val = parseFloat(match[1]);
    const sourceUnit = (match[2] || '').toLowerCase();
    
    // Normalize to meters first
    if (sourceUnit.startsWith('f')) { // feet
        val = val / 3.28084;
    } else if (sourceUnit === 'cm') {
        val = val / 100;
    }
    
    // Convert to target
    if (targetUnit === 'ft') {
        val = val * 3.28084;
    }
    
    return parseFloat(val.toFixed(2));
};

const TideChart: React.FC<TideChartProps> = ({ events, unit }) => {
  // Sort events by time
  const sortedEvents = [...events].sort((a, b) => timeToDecimal(a.time) - timeToDecimal(b.time));

  // Generate data points
  const data = sortedEvents.map(e => ({
    timeLabel: e.time,
    timeValue: timeToDecimal(e.time),
    height: convertHeightToNumber(e.height, unit),
    type: e.type,
    unitLabel: unit
  }));

  // Custom Tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const point = payload[0].payload;
      return (
        <div className="bg-slate-800 border border-slate-600 p-2 rounded shadow-lg text-sm">
          <p className="font-bold text-cyan-300">{point.timeLabel}</p>
          <p className="text-white">{point.type}: {point.height} {point.unitLabel}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-64 mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorHeight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis 
            dataKey="timeValue" 
            type="number" 
            domain={[0, 24]} 
            tickFormatter={(tick) => `${tick}:00`} 
            stroke="#94a3b8"
            tick={{fontSize: 12}}
          />
          <YAxis stroke="#94a3b8" tick={{fontSize: 12}} unit={unit} width={40} />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="height" 
            stroke="#22d3ee" 
            fillOpacity={1} 
            fill="url(#colorHeight)" 
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TideChart;