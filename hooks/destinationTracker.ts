import * as Location from 'expo-location';
import { triggerAlarm } from '.././services/alarmNotification';

export const startTracking = async (destLat: number, destLng: number, radiusKm: number) => {
  // Request permission
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') return;

  // Watch position every 10 seconds (Balance between accuracy and battery)
  const watcher = await Location.watchPositionAsync(
    {
      accuracy: Location.Accuracy.High,
      timeInterval: 10000,
      distanceInterval: 100,
    },
    (location) => {
      const { latitude, longitude } = location.coords;
      
      // Calculate distance using Haversine formula
      const dist = calculateDistance(latitude, longitude, destLat, destLng);
      
      if (dist <= radiusKm) {
        triggerAlarm();
        watcher.remove(); // Stop tracking once arrived
      }
    }
  );
};

// Helper function for distance
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; 
}