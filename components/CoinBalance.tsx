import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function CoinBalance({ coins }: { coins: number }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>🪙 {coins}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 8, backgroundColor: '#eee', borderRadius: 8 },
  text: { fontWeight: '600' },
});
