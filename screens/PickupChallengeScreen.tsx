import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function PickupChallengeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pickup Challenge</Text>
      <Text>Coming soon...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 8 },
});
