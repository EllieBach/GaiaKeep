import AsyncStorage from '@react-native-async-storage/async-storage';

export type ChallengeProgress = {
  id: string;
  progress: number; // 0..1
  updatedAt: number;
};

const KEY = 'challengeProgress';

export async function getChallengeProgress(): Promise<ChallengeProgress[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function upsertChallengeProgress(entry: ChallengeProgress) {
  const list = await getChallengeProgress();
  const idx = list.findIndex(x => x.id === entry.id);
  if (idx >= 0) list[idx] = entry; else list.push(entry);
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}
