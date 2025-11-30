// This file is deprecated. 
// We have switched to using direct NOAA API calls in services/tides.ts for more reliability and to avoid AI hallucinations on numerical data.
export const fetchTideData = async () => {
  throw new Error("This service is deprecated. Use services/tides.ts instead.");
};
