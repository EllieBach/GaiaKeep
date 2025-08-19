import AsyncStorage from '@react-native-async-storage/async-storage';

export type TrashReport = {
  id: string;
  photoUri?: string;
  description?: string;
  createdAt: number;
  location?: { latitude: number; longitude: number };
};

const KEY = 'trashReports';

export async function getReports(): Promise<TrashReport[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function saveReport(report: TrashReport) {
  const list = await getReports();
  list.unshift(report);
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}
