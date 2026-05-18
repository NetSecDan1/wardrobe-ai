import * as ImagePicker from 'expo-image-picker';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { colors, spacing } from '@/theme';
import { useWardrobeStore } from '@/store/wardrobeStore';

export default function AddScreen() {
  const { wardrobe, addMockItem, processing } = useWardrobeStore();
  const newest = wardrobe[0];

  const addFromLibrary = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.8 });
    if (!result.canceled) await addMockItem(result.assets[0].uri);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.h1}>Add clothing</Text>
      <Text style={styles.copy}>Snap or import an item. The MVP runs the same pipeline the production app will use: background removal, AI classification, review, then save.</Text>
      <View style={styles.pipeline}>
        <Text style={styles.step}>1. Remove background</Text>
        <Text style={styles.step}>2. Classify type, color, season, formality</Text>
        <Text style={styles.step}>3. Save to wardrobe</Text>
      </View>
      <Button label={processing ? 'Processing...' : 'Import from photo library'} onPress={addFromLibrary} disabled={processing} />
      <View style={{ height: 12 }} />
      <Button label="Add demo navy tee" variant="ghost" onPress={() => void addMockItem('mock://navy-tee.jpg')} disabled={processing} />

      {newest ? (
        <View style={styles.review}>
          <Text style={styles.reviewTitle}>Latest item review</Text>
          <Image source={{ uri: newest.processedUrl }} style={styles.image} />
          <Text style={styles.itemName}>{newest.primaryColor} {newest.itemType}</Text>
          <Text style={styles.meta}>{newest.category} • formality {newest.formality}/5 • {newest.season.join(', ')}</Text>
          <Text style={styles.meta}>Occasions: {newest.occasions.join(', ')}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  content: { padding: spacing.xl, paddingTop: 64 },
  h1: { color: colors.ink, fontSize: 34, fontWeight: '900' },
  copy: { color: colors.muted, lineHeight: 22, marginVertical: 14 },
  pipeline: { backgroundColor: colors.card, borderRadius: 24, padding: 18, borderWidth: 1, borderColor: colors.line, marginBottom: 18 },
  step: { color: colors.ink, fontWeight: '700', marginBottom: 8 },
  review: { marginTop: 24, backgroundColor: colors.card, borderRadius: 24, padding: 16, borderWidth: 1, borderColor: colors.line },
  reviewTitle: { fontWeight: '900', fontSize: 18, marginBottom: 12, color: colors.ink },
  image: { height: 220, borderRadius: 18, backgroundColor: colors.paper },
  itemName: { color: colors.ink, fontSize: 20, fontWeight: '900', marginTop: 12, textTransform: 'capitalize' },
  meta: { color: colors.muted, marginTop: 5, textTransform: 'capitalize' }
});
