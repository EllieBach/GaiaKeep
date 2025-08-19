import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function ProgressBar({ value, max = 100 }: { value: number; max?: number }) {
  const pct = Math.max(0, Math.min(1, value / max));
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${pct * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 10, backgroundColor: '#eee', borderRadius: 999, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: '#22c55e' },
});
