import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '@/theme';

type Props = { label: string; onPress: () => void; variant?: 'primary' | 'ghost'; disabled?: boolean };

export function Button({ label, onPress, variant = 'primary', disabled }: Props) {
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={[styles.base, variant === 'ghost' ? styles.ghost : styles.primary, disabled && styles.disabled]}>
      <Text style={[styles.text, variant === 'ghost' && styles.ghostText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: 16, paddingVertical: 13, paddingHorizontal: 18, alignItems: 'center' },
  primary: { backgroundColor: colors.ink },
  ghost: { backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line },
  disabled: { opacity: 0.5 },
  text: { color: 'white', fontWeight: '700', fontSize: 15 },
  ghostText: { color: colors.ink }
});
