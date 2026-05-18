import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { OutfitCard } from '@/components/OutfitCard';
import { colors, spacing } from '@/theme';
import { useWardrobeStore } from '@/store/wardrobeStore';
import type { Mood, Occasion } from '@/types';

const moods: { value: Mood; label: string }[] = [
  { value: 'low-effort', label: 'Low effort' },
  { value: 'normal', label: 'Normal' },
  { value: 'effort', label: 'Putting in effort' }
];
const occasions: { value: Occasion; label: string }[] = [
  { value: 'work', label: 'Work' },
  { value: 'casual', label: 'Casual' },
  { value: 'date', label: 'Date' },
  { value: 'travel', label: 'Travel' },
  { value: 'gym', label: 'Gym' }
];

export default function TodayScreen() {
  const { profile, weather, mood, occasion, outfits, setMood, setOccasion, generateOutfits, logOutfit } = useWardrobeStore();
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>Fitt MVP</Text>
      <Text style={styles.h1}>Never think about what to wear again.</Text>
      <View style={styles.weatherCard}>
        <Text style={styles.weatherTemp}>{weather.temperatureF}°</Text>
        <View>
          <Text style={styles.weatherCity}>{weather.city}</Text>
          <Text style={styles.weatherMeta}>{weather.condition} • {weather.humidity}% humidity</Text>
        </View>
      </View>

      <Text style={styles.section}>Mood</Text>
      <View style={styles.wrap}>{moods.map((item) => <Chip key={item.value} {...item} selected={mood === item.value} onPress={setMood} />)}</View>
      <Text style={styles.section}>Occasion</Text>
      <View style={styles.wrap}>{occasions.map((item) => <Chip key={item.value} {...item} selected={occasion === item.value} onPress={setOccasion} />)}</View>

      <Button label={outfits.length ? 'Shuffle outfits' : 'Show me outfits'} onPress={generateOutfits} />
      <Text style={styles.quota}>{profile.freeSuggestionsRemaining} free suggestions left before Pro.</Text>

      <View style={styles.outfits}>{outfits.map((outfit) => <OutfitCard key={outfit.id} outfit={outfit} onWear={logOutfit} />)}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  content: { padding: spacing.xl, paddingTop: 64 },
  kicker: { color: colors.primaryDark, fontWeight: '900', letterSpacing: 1, textTransform: 'uppercase' },
  h1: { color: colors.ink, fontSize: 34, lineHeight: 38, fontWeight: '900', marginTop: 8, marginBottom: 20 },
  weatherCard: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 18, backgroundColor: colors.card, borderRadius: 24, borderWidth: 1, borderColor: colors.line },
  weatherTemp: { fontSize: 48, fontWeight: '900', color: colors.ink },
  weatherCity: { fontSize: 18, fontWeight: '800', color: colors.ink },
  weatherMeta: { color: colors.muted, marginTop: 4, textTransform: 'capitalize' },
  section: { marginTop: 22, marginBottom: 10, fontSize: 16, fontWeight: '900', color: colors.ink },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
  quota: { color: colors.muted, textAlign: 'center', marginTop: 10 },
  outfits: { marginTop: 22 }
});
