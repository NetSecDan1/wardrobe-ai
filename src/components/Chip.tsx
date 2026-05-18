import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '@/theme';

type Props<T extends string> = { value: T; label: string; selected: boolean; onPress: (value: T) => void };

export function Chip<T extends string>({ value, label, selected, onPress }: Props<T>) {
  return (
    <Pressable onPress={() => onPress(value)} style={[styles.chip, selected && styles.selected]}>
      <Text style={[styles.text, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { borderRadius: 999, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.card, paddingHorizontal: 14, paddingVertical: 9, marginRight: 8, marginBottom: 8 },
  selected: { backgroundColor: colors.ink, borderColor: colors.ink },
  text: { color: colors.muted, fontWeight: '600' },
  selectedText: { color: 'white' }
});
