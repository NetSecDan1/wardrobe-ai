import { Image, StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { colors } from '@/theme';
import type { Outfit } from '@/types';

export function OutfitCard({ outfit, onWear }: { outfit: Outfit; onWear: (outfit: Outfit) => void }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        {outfit.items.map((item) => (
          <Image key={item.id} source={{ uri: item.processedUrl }} style={styles.image} />
        ))}
      </View>
      <Text style={styles.title}>{outfit.occasion} outfit</Text>
      <Text style={styles.reasoning}>{outfit.reasoning}</Text>
      <Text style={styles.items}>{outfit.items.map((item) => `${item.primaryColor} ${item.itemType}`).join(' • ')}</Text>
      <Button label="Wear this" onPress={() => onWear(outfit)} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: 24, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.line },
  row: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  image: { width: 70, height: 86, borderRadius: 14, backgroundColor: colors.paper },
  title: { color: colors.ink, fontSize: 18, fontWeight: '900', textTransform: 'capitalize' },
  reasoning: { color: colors.muted, marginTop: 6, lineHeight: 20 },
  items: { color: colors.ink, marginVertical: 12, fontWeight: '600', textTransform: 'capitalize' }
});
