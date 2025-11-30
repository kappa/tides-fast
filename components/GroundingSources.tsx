import React from 'react';
import { GroundingSource } from '../types';

interface Props {
  sources: GroundingSource[];
}

const GroundingSources: React.FC<Props> = ({ sources }) => {
  if (!sources || sources.length === 0) return null;

  return (
    <div className="mt-6 pt-4 border-t border-slate-700">
      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Data Sources</h4>
      <div className="flex flex-wrap gap-2">
        {sources.map((source, idx) => (
          <a 
            key={idx} 
            href={source.uri} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs text-cyan-400 hover:text-cyan-300 hover:underline bg-slate-800 px-2 py-1 rounded transition-colors"
          >
            {source.title}
          </a>
        ))}
      </div>
    </div>
  );
};

export default GroundingSources;