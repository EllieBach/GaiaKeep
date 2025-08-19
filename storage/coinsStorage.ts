import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'coins';

export async function getCoins(): Promise<number> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? Number(raw) || 0 : 0;
}

export async function setCoins(amount: number) {
  await AsyncStorage.setItem(KEY, String(amount));
}

export async function addCoins(delta: number) {
  const current = await getCoins();
  await setCoins(current + delta);
}
