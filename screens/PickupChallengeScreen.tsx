import CoinBalance from '@/components/CoinBalance';
import ProgressBar from '@/components/ProgressBar';
import { DAILY_LITTER_GOAL, DAILY_LITTER_REWARD, getDailyLitter, incrementDailyLitter, setDailyLitterCount } from '@/storage/challengeStorage';
import { getCoins } from '@/storage/coinsStorage';
import React, { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function PickupChallengeScreen() {
  const [count, setCount] = useState(0);
  const [coins, setCoins] = useState(0);
  const [rewarded, setRewarded] = useState(false);

  useEffect(() => {
    refresh();
  }, []);

  async function refresh() {
    const s = await getDailyLitter();
    setCount(s.count);
    setRewarded(!!s.rewarded);
    setCoins(await getCoins());
  }

  const addOne = async () => {
    const s = await incrementDailyLitter(1);
    setCount(s.count);
    setRewarded(!!s.rewarded);
    setCoins(await getCoins());
  };

  const resetToday = async () => {
    const s = await setDailyLitterCount(0);
    setCount(s.count);
    setRewarded(!!s.rewarded);
  };

  const done = count >= DAILY_LITTER_GOAL;
  const remaining = Math.max(0, DAILY_LITTER_GOAL - count);

  return (
    <View style={styles.container}>
      <CoinBalance coins={coins} />

      <Text style={styles.title}>Daily Pickup Challenge</Text>
      <Text style={styles.subtitle}>Pick up {DAILY_LITTER_GOAL} pieces of litter today</Text>

      <View style={styles.progressBox}>
        <ProgressBar value={count} max={DAILY_LITTER_GOAL} />
        <Text style={styles.progressText}>
          {count}/{DAILY_LITTER_GOAL} {done ? 'Done! 🎉' : `(${remaining} to go)`}
        </Text>
      </View>

      <View style={styles.row}>
        <Button title="+1 picked" onPress={addOne} disabled={done} />
        <Button title="Reset" onPress={resetToday} />
      </View>

      <Text style={styles.note}>
        Reward: +{DAILY_LITTER_REWARD} coins {rewarded ? '(claimed)' : '(on completion)'}
      </Text>
      <Text style={styles.note}>Resets daily at midnight (local time).</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, gap: 14, alignItems: 'center', justifyContent: 'center', padding: 16 },
  title: { fontSize: 22, fontWeight: '700' },
  subtitle: { fontSize: 16, color: '#555' },
  progressBox: { width: '80%', gap: 8 },
  progressText: { textAlign: 'center' },
  row: { flexDirection: 'row', gap: 12 },
  note: { color: '#666', fontSize: 12 },
});
