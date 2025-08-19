// Placeholder utilities for location. Replace with expo-location if needed.
export type Coordinates = { latitude: number; longitude: number };

export async function requestLocationPermission(): Promise<boolean> {
  // TODO: Implement with expo-location
  return true;
}

export async function getCurrentLocation(): Promise<Coordinates | null> {
  // TODO: Implement with expo-location
  return null;
}
