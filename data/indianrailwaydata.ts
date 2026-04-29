// src/data/railwayData.ts
// Indian Railways Dataset for Destination Alarm App Testing

export interface Station {
  stationCode: string;
  stationName: string;
  distance: number; // km from origin
  arrivalTime: string | null;
  departureTime: string | null;
}

export interface Train {
  trainNo: string;
  trainName: string;
  from: string;
  to: string;
  totalDistance: number; // km
  stations: Station[];
}

export interface TestScenario {
  label: string;
  currentDistance: number;
  destinationDistance: number;
  alarmRadius: number;
  expectedAlarm: boolean;
}

// ─── Dataset ────────────────────────────────────────────────────────────────

export const TRAINS: Train[] = [
  {
    trainNo: "12951",
    trainName: "Mumbai Rajdhani Express",
    from: "Mumbai Central",
    to: "New Delhi",
    totalDistance: 1384,
    stations: [
      { stationCode: "BCT",  stationName: "Mumbai Central",    distance: 0,    arrivalTime: null,    departureTime: "17:00" },
      { stationCode: "BRC",  stationName: "Vadodara Junction", distance: 392,  arrivalTime: "21:05", departureTime: "21:15" },
      { stationCode: "RTM",  stationName: "Ratlam Junction",   distance: 528,  arrivalTime: "23:10", departureTime: "23:20" },
      { stationCode: "KOT",  stationName: "Kota Junction",     distance: 762,  arrivalTime: "02:10", departureTime: "02:20" },
      { stationCode: "SWM",  stationName: "Sawai Madhopur",    distance: 835,  arrivalTime: "03:15", departureTime: "03:17" },
      { stationCode: "AGC",  stationName: "Agra Cantt",        distance: 1098, arrivalTime: "06:35", departureTime: "06:40" },
      { stationCode: "MTJ",  stationName: "Mathura Junction",  distance: 1140, arrivalTime: "07:18", departureTime: "07:20" },
      { stationCode: "NDLS", stationName: "New Delhi",         distance: 1384, arrivalTime: "08:35", departureTime: null   },
    ],
  },
  {
    trainNo: "12301",
    trainName: "Howrah Rajdhani Express",
    from: "Howrah Junction",
    to: "New Delhi",
    totalDistance: 1447,
    stations: [
      { stationCode: "HWH",  stationName: "Howrah Junction",    distance: 0,    arrivalTime: null,    departureTime: "16:55" },
      { stationCode: "DHN",  stationName: "Dhanbad Junction",   distance: 256,  arrivalTime: "20:40", departureTime: "20:45" },
      { stationCode: "GAYA", stationName: "Gaya Junction",      distance: 382,  arrivalTime: "22:27", departureTime: "22:32" },
      { stationCode: "MGS",  stationName: "Mughal Sarai Jn",    distance: 533,  arrivalTime: "01:00", departureTime: "01:10" },
      { stationCode: "ALD",  stationName: "Allahabad Junction", distance: 629,  arrivalTime: "02:45", departureTime: "02:55" },
      { stationCode: "CNB",  stationName: "Kanpur Central",     distance: 779,  arrivalTime: "04:50", departureTime: "05:00" },
      { stationCode: "NDLS", stationName: "New Delhi",          distance: 1447, arrivalTime: "10:00", departureTime: null   },
    ],
  },
  {
    trainNo: "12002",
    trainName: "New Delhi Bhopal Shatabdi",
    from: "New Delhi",
    to: "Habibganj",
    totalDistance: 701,
    stations: [
      { stationCode: "NDLS", stationName: "New Delhi",      distance: 0,   arrivalTime: null,    departureTime: "06:00" },
      { stationCode: "AGC",  stationName: "Agra Cantt",     distance: 195, arrivalTime: "08:10", departureTime: "08:15" },
      { stationCode: "GWL",  stationName: "Gwalior",        distance: 282, arrivalTime: "09:25", departureTime: "09:30" },
      { stationCode: "JHS",  stationName: "Jhansi Junction",distance: 403, arrivalTime: "10:48", departureTime: "10:53" },
      { stationCode: "BPL",  stationName: "Bhopal Junction",distance: 695, arrivalTime: "13:55", departureTime: "14:00" },
      { stationCode: "HBJ",  stationName: "Habibganj",      distance: 701, arrivalTime: "14:05", departureTime: null   },
    ],
  },
  {
    trainNo: "22691",
    trainName: "Rajdhani Express (SBC)",
    from: "KSR Bengaluru City",
    to: "Hazrat Nizamuddin",
    totalDistance: 2444,
    stations: [
      { stationCode: "SBC",  stationName: "KSR Bengaluru City",  distance: 0,    arrivalTime: null,    departureTime: "20:00" },
      { stationCode: "YPR",  stationName: "Yesvantpur Junction", distance: 12,   arrivalTime: "20:20", departureTime: "20:25" },
      { stationCode: "GTL",  stationName: "Guntakal Junction",   distance: 293,  arrivalTime: "01:25", departureTime: "01:30" },
      { stationCode: "WADI", stationName: "Wadi Junction",       distance: 476,  arrivalTime: "04:05", departureTime: "04:10" },
      { stationCode: "SC",   stationName: "Secunderabad Jn",     distance: 664,  arrivalTime: "07:00", departureTime: "07:15" },
      { stationCode: "NGP",  stationName: "Nagpur Junction",     distance: 1122, arrivalTime: "12:45", departureTime: "12:55" },
      { stationCode: "BPL",  stationName: "Bhopal Junction",     distance: 1549, arrivalTime: "18:10", departureTime: "18:20" },
      { stationCode: "JHS",  stationName: "Jhansi Junction",     distance: 1655, arrivalTime: "19:48", departureTime: "19:53" },
      { stationCode: "AGC",  stationName: "Agra Cantt",          distance: 1862, arrivalTime: "22:15", departureTime: "22:20" },
      { stationCode: "NZM",  stationName: "Hazrat Nizamuddin",   distance: 2444, arrivalTime: "06:35", departureTime: null   },
    ],
  },
  {
    trainNo: "12621",
    trainName: "Tamil Nadu Express",
    from: "Chennai Central",
    to: "New Delhi",
    totalDistance: 2187,
    stations: [
      { stationCode: "MAS",  stationName: "Chennai Central",     distance: 0,    arrivalTime: null,    departureTime: "22:00" },
      { stationCode: "JTJ",  stationName: "Jolarpettai Jn",      distance: 216,  arrivalTime: "01:55", departureTime: "02:00" },
      { stationCode: "SA",   stationName: "Salem Junction",      distance: 341,  arrivalTime: "03:22", departureTime: "03:27" },
      { stationCode: "ED",   stationName: "Erode Junction",      distance: 397,  arrivalTime: "04:15", departureTime: "04:20" },
      { stationCode: "CBE",  stationName: "Coimbatore Junction", distance: 496,  arrivalTime: "05:45", departureTime: "05:55" },
      { stationCode: "GTL",  stationName: "Guntakal Junction",   distance: 856,  arrivalTime: "13:05", departureTime: "13:15" },
      { stationCode: "SC",   stationName: "Secunderabad Jn",     distance: 1114, arrivalTime: "16:55", departureTime: "17:05" },
      { stationCode: "NGP",  stationName: "Nagpur Junction",     distance: 1581, arrivalTime: "22:50", departureTime: "23:00" },
      { stationCode: "JBP",  stationName: "Jabalpur Junction",   distance: 1767, arrivalTime: "02:05", departureTime: "02:15" },
      { stationCode: "BPL",  stationName: "Bhopal Junction",     distance: 1946, arrivalTime: "05:00", departureTime: "05:10" },
      { stationCode: "AGC",  stationName: "Agra Cantt",          distance: 2110, arrivalTime: "09:00", departureTime: "09:05" },
      { stationCode: "NDLS", stationName: "New Delhi",           distance: 2187, arrivalTime: "10:30", departureTime: null   },
    ],
  },
  {
    trainNo: "12723",
    trainName: "Telangana Express",
    from: "Hyderabad Deccan",
    to: "New Delhi",
    totalDistance: 1659,
    stations: [
      { stationCode: "HYB",  stationName: "Hyderabad Deccan",    distance: 0,    arrivalTime: null,    departureTime: "06:25" },
      { stationCode: "SC",   stationName: "Secunderabad Jn",     distance: 12,   arrivalTime: "06:55", departureTime: "07:00" },
      { stationCode: "BZA",  stationName: "Vijayawada Junction", distance: 277,  arrivalTime: "11:10", departureTime: "11:20" },
      { stationCode: "NGP",  stationName: "Nagpur Junction",     distance: 702,  arrivalTime: "17:40", departureTime: "17:50" },
      { stationCode: "BPL",  stationName: "Bhopal Junction",     distance: 1129, arrivalTime: "23:15", departureTime: "23:25" },
      { stationCode: "JHS",  stationName: "Jhansi Junction",     distance: 1235, arrivalTime: "01:08", departureTime: "01:13" },
      { stationCode: "GWL",  stationName: "Gwalior",             distance: 1356, arrivalTime: "02:45", departureTime: "02:50" },
      { stationCode: "AGC",  stationName: "Agra Cantt",          distance: 1453, arrivalTime: "04:15", departureTime: "04:20" },
      { stationCode: "NDLS", stationName: "New Delhi",           distance: 1659, arrivalTime: "07:15", departureTime: null   },
    ],
  },
  {
    trainNo: "15001",
    trainName: "Muzaffarpur Express",
    from: "Gorakhpur Junction",
    to: "Muzaffarpur Junction",
    totalDistance: 290,
    stations: [
      { stationCode: "GKP", stationName: "Gorakhpur Junction",   distance: 0,   arrivalTime: null,    departureTime: "07:30" },
      { stationCode: "GD",  stationName: "Gonda Junction",       distance: 57,  arrivalTime: "08:45", departureTime: "08:50" },
      { stationCode: "BNY", stationName: "Barabanki Junction",   distance: 98,  arrivalTime: "09:45", departureTime: "09:47" },
      { stationCode: "CPR", stationName: "Chhapra Junction",     distance: 190, arrivalTime: "11:30", departureTime: "11:35" },
      { stationCode: "SEE", stationName: "Sonpur Junction",      distance: 245, arrivalTime: "12:30", departureTime: "12:32" },
      { stationCode: "MFP", stationName: "Muzaffarpur Junction", distance: 290, arrivalTime: "13:15", departureTime: null   },
    ],
  },
  {
    trainNo: "12009",
    trainName: "Mumbai Ahmedabad Shatabdi",
    from: "Mumbai Central",
    to: "Ahmedabad Junction",
    totalDistance: 493,
    stations: [
      { stationCode: "BCT", stationName: "Mumbai Central",     distance: 0,   arrivalTime: null,    departureTime: "06:10" },
      { stationCode: "BVI", stationName: "Borivali",           distance: 28,  arrivalTime: "06:40", departureTime: "06:42" },
      { stationCode: "BH",  stationName: "Bharuch Junction",   distance: 313, arrivalTime: "09:47", departureTime: "09:50" },
      { stationCode: "BRC", stationName: "Vadodara Junction",  distance: 391, arrivalTime: "10:40", departureTime: "10:50" },
      { stationCode: "ND",  stationName: "Nadiad Junction",    distance: 425, arrivalTime: "11:18", departureTime: "11:20" },
      { stationCode: "ADI", stationName: "Ahmedabad Junction", distance: 493, arrivalTime: "12:30", departureTime: null   },
    ],
  },
];

// ─── Utility Functions ───────────────────────────────────────────────────────

/** Get all stations for a given train number */
export function getStationsForTrain(trainNo: string): Station[] {
  const train = TRAINS.find((t) => t.trainNo === trainNo);
  return train ? train.stations : [];
}

/** Get remaining distance from current station to destination station */
export function getRemainingDistance(
  trainNo: string,
  currentStationCode: string,
  destinationCode: string
): number | null {
  const stations = getStationsForTrain(trainNo);
  const current = stations.find((s) => s.stationCode === currentStationCode);
  const destination = stations.find((s) => s.stationCode === destinationCode);
  if (!current || !destination) return null;
  return Math.max(0, destination.distance - current.distance);
}

/** Get upcoming stations within a given radius (km) from current distance travelled */
export function getStationsWithinRadius(
  trainNo: string,
  currentDistanceTravelled: number,
  radiusKm: number
): Station[] {
  const stations = getStationsForTrain(trainNo);
  return stations.filter(
    (s) =>
      s.distance > currentDistanceTravelled &&
      s.distance <= currentDistanceTravelled + radiusKm
  );
}

/** Core alarm trigger — returns true when within alarm radius of destination */
export function shouldTriggerAlarm(
  destinationDistance: number,
  currentDistance: number,
  alarmRadiusKm: number = 20
): boolean {
  const remaining = destinationDistance - currentDistance;
  return remaining > 0 && remaining <= alarmRadiusKm;
}

/** Get a flat list of all unique stations across all trains (useful for search/autocomplete) */
export function getAllStations(): { code: string; name: string }[] {
  const stationMap = new Map<string, string>();
  TRAINS.forEach((train) => {
    train.stations.forEach((s) => {
      if (!stationMap.has(s.stationCode)) {
        stationMap.set(s.stationCode, s.stationName);
      }
    });
  });
  return Array.from(stationMap.entries()).map(([code, name]) => ({ code, name }));
}

// ─── Test Scenarios ──────────────────────────────────────────────────────────

export const TEST_SCENARIOS: TestScenario[] = [
  {
    label: "Far from destination",
    currentDistance: 100,
    destinationDistance: 500,
    alarmRadius: 20,
    expectedAlarm: false,
  },
  {
    label: "Entering alarm radius",
    currentDistance: 485,
    destinationDistance: 500,
    alarmRadius: 20,
    expectedAlarm: true,
  },
  {
    label: "At destination",
    currentDistance: 500,
    destinationDistance: 500,
    alarmRadius: 20,
    expectedAlarm: false,
  },
  {
    label: "Just passed destination",
    currentDistance: 510,
    destinationDistance: 500,
    alarmRadius: 20,
    expectedAlarm: false,
  },
  {
    label: "10 km before destination",
    currentDistance: 490,
    destinationDistance: 500,
    alarmRadius: 20,
    expectedAlarm: true,
  },
];