import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export type ShopItemData = { id: string; title: string; price: number; image?: any };

export default function ShopItem({ item }: { item: ShopItemData }) {
  return (
    <View style={styles.card}>
      {item.image ? <Image source={item.image} style={styles.image} /> : null}
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.price}>{item.price} 🪙</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, borderRadius: 12, backgroundColor: '#fff', gap: 6 },
  image: { width: 80, height: 80, borderRadius: 8, backgroundColor: '#eee' },
  title: { fontWeight: '600' },
  price: { color: '#666' },
});
