
export const MAP_IMAGE_URL = "https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg";

export const SAMPLE_TIDE_DATA = {
  locationName: "Sample Beach, CA",
  today: [
    { time: "05:12 AM", type: "Low", height: "0.2ft" },
    { time: "11:45 AM", type: "High", height: "5.8ft" },
    { time: "05:30 PM", type: "Low", height: "0.5ft" },
    { time: "11:50 PM", type: "High", height: "6.1ft" }
  ],
  nextHighSupertide: {
    date: "2024-12-14",
    type: "High",
    height: "7.2ft",
    description: "King Tide expecting coastal flooding in low-lying areas."
  },
  nextLowSupertide: {
    date: "2024-12-14",
    type: "Low",
    height: "-1.8ft",
    description: "Excellent minus tide for tidepooling."
  }
};
