
export enum TideType {
  HIGH = 'High',
  LOW = 'Low'
}

export interface TideEvent {
  time: string; // e.g., "04:30 AM"
  type: TideType;
  height: string; // e.g., "1.2m" or "4.5ft"
  timestamp?: number; // Internal for sorting/graphing
}

export interface SupertideEvent {
  date: string;
  type: TideType;
  height: string;
  description: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface TideData {
  locationName: string;
  today: TideEvent[];
  nextHighSupertide: SupertideEvent;
  nextLowSupertide: SupertideEvent;
  sources: GroundingSource[];
  rawText?: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}
