import { addCoins } from '@/storage/coinsStorage';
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

// --- Daily Litter Challenge (pick up 5 pieces per day) ---
export const DAILY_LITTER_GOAL = 5;
export const DAILY_LITTER_REWARD = 20; // coins awarded on completion
const DAILY_KEY = 'dailyLitterChallenge_v1';

export type DailyLitterState = {
  date: string; // YYYY-MM-DD (local)
  count: number; // number of items picked today
  rewarded?: boolean; // whether coins were awarded today
};

function todayLocalISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

async function normalizeToToday(state?: DailyLitterState | null): Promise<DailyLitterState> {
  const today = todayLocalISO();
  if (!state || state.date !== today) {
    const fresh: DailyLitterState = { date: today, count: 0, rewarded: false };
    await AsyncStorage.setItem(DAILY_KEY, JSON.stringify(fresh));
    return fresh;
  }
  // Backfill rewarded flag if missing
  if (typeof state.rewarded !== 'boolean') state.rewarded = false;
  return state;
}

export async function getDailyLitter(): Promise<DailyLitterState> {
  const raw = await AsyncStorage.getItem(DAILY_KEY);
  const parsed: DailyLitterState | null = raw ? JSON.parse(raw) : null;
  return normalizeToToday(parsed);
}

export async function setDailyLitterCount(count: number): Promise<DailyLitterState> {
  const state = await getDailyLitter();
  const clamped = Math.max(0, Math.min(count, DAILY_LITTER_GOAL));
  let next: DailyLitterState = { ...state, count: clamped };
  // Award if newly completed and not yet rewarded
  if (clamped >= DAILY_LITTER_GOAL && !state.rewarded) {
    await addCoins(DAILY_LITTER_REWARD);
    next = { ...next, rewarded: true };
  }
  await AsyncStorage.setItem(DAILY_KEY, JSON.stringify(next));
  return next;
}

export async function incrementDailyLitter(delta = 1): Promise<DailyLitterState> {
  const state = await getDailyLitter();
  const nextCount = Math.max(0, Math.min(state.count + delta, DAILY_LITTER_GOAL));
  let next: DailyLitterState = { ...state, count: nextCount };
  // Detect crossing the goal threshold for the first time today
  if (state.count < DAILY_LITTER_GOAL && nextCount >= DAILY_LITTER_GOAL && !state.rewarded) {
    await addCoins(DAILY_LITTER_REWARD);
    next.rewarded = true;
  }
  await AsyncStorage.setItem(DAILY_KEY, JSON.stringify(next));
  return next;
}
