import { Image, StyleSheet, Text, View } from 'react-native';
import type { ClothingItem } from '@/types';
import { colors } from '@/theme';

export function ItemCard({ item }: { item: ClothingItem }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.processedUrl }} style={styles.image} />
      <Text numberOfLines={1} style={styles.title}>{item.primaryColor} {item.itemType}</Text>
      <Text style={styles.meta}>{item.category} • worn {item.wearCount}x</Text>
      {item.fitStatus ? <Text style={styles.fit}>Fit: {item.fitStatus}</Text> : <Text style={styles.unset}>Fit unset</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', backgroundColor: colors.card, borderRadius: 20, padding: 10, marginBottom: 14, borderWidth: 1, borderColor: colors.line },
  image: { height: 126, borderRadius: 14, backgroundColor: colors.paper, marginBottom: 10 },
  title: { color: colors.ink, fontWeight: '800', textTransform: 'capitalize' },
  meta: { color: colors.muted, fontSize: 12, marginTop: 3, textTransform: 'capitalize' },
  fit: { color: colors.success, fontSize: 12, marginTop: 4, textTransform: 'capitalize' },
  unset: { color: colors.warning, fontSize: 12, marginTop: 4 }
});
