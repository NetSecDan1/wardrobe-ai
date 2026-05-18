import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Chip } from '@/components/Chip';
import { ItemCard } from '@/components/ItemCard';
import { colors, spacing } from '@/theme';
import { useWardrobeStore } from '@/store/wardrobeStore';
import type { Category } from '@/types';

const filters: { value: Category | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'top', label: 'Tops' },
  { value: 'bottom', label: 'Bottoms' },
  { value: 'outerwear', label: 'Outerwear' },
  { value: 'shoes', label: 'Shoes' },
  { value: 'accessory', label: 'Accessories' }
];

export default function WardrobeScreen() {
  const { wardrobe, selectedCategory, setCategory } = useWardrobeStore();
  const visible = wardrobe.filter((item) => item.active && (selectedCategory === 'all' || item.category === selectedCategory));
  const wornItems = wardrobe.filter((item) => item.wearCount > 0).length;
  const activeItems = wardrobe.filter((item) => item.active).length;
  const wornPercent = Math.round((wornItems / activeItems) * 100);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.h1}>Wardrobe</Text>
      <View style={styles.stats}>
        <Text style={styles.statBig}>{activeItems}</Text>
        <Text style={styles.statText}>active items • worn {wornPercent}% of wardrobe</Text>
      </View>
      <View style={styles.filters}>{filters.map((item) => <Chip key={item.value} {...item} selected={selectedCategory === item.value} onPress={setCategory} />)}</View>
      <View style={styles.grid}>{visible.map((item) => <ItemCard key={item.id} item={item} />)}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  content: { padding: spacing.xl, paddingTop: 64 },
  h1: { color: colors.ink, fontSize: 34, fontWeight: '900', marginBottom: 14 },
  stats: { backgroundColor: colors.ink, borderRadius: 24, padding: 18, marginBottom: 16 },
  statBig: { color: 'white', fontSize: 44, fontWeight: '900' },
  statText: { color: '#CBD5E1', fontWeight: '700' },
  filters: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }
});
