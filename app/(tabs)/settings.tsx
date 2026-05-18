import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '@/theme';
import { useWardrobeStore } from '@/store/wardrobeStore';

export default function SettingsScreen() {
  const { profile, wardrobe, wearLog } = useWardrobeStore();
  const unsetFit = wardrobe.filter((item) => item.active && item.fitStatus === null).length;
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.h1}>Settings</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Profile</Text>
        <Text style={styles.value}>{profile.name}</Text>
        <Text style={styles.meta}>{profile.city} • daily suggestion at {profile.notificationTime}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Subscription</Text>
        <Text style={styles.value}>{profile.subscription === 'pro' ? 'Fitt Pro' : 'Free MVP'}</Text>
        <Text style={styles.meta}>Free tier: {profile.freeItemsLimit} items + {profile.freeSuggestionsRemaining} suggestions. RevenueCat integration slot is ready for Pro.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Fit tracking</Text>
        <Text style={styles.value}>{unsetFit} items need fit status</Text>
        <Text style={styles.meta}>Mark fits / tight / oversized to support passive body-change tracking without scale anxiety.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Wear log</Text>
        <Text style={styles.value}>{wearLog.length} logged wears</Text>
        <Text style={styles.meta}>Daily outfit cards write here when you tap “Wear this”.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  content: { padding: spacing.xl, paddingTop: 64 },
  h1: { color: colors.ink, fontSize: 34, fontWeight: '900', marginBottom: 16 },
  card: { backgroundColor: colors.card, borderRadius: 24, padding: 18, borderWidth: 1, borderColor: colors.line, marginBottom: 14 },
  label: { color: colors.primaryDark, textTransform: 'uppercase', fontWeight: '900', letterSpacing: 1, fontSize: 12 },
  value: { color: colors.ink, fontSize: 22, fontWeight: '900', marginTop: 8, textTransform: 'capitalize' },
  meta: { color: colors.muted, lineHeight: 21, marginTop: 6 }
});
