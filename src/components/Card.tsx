import { View, Text, Pressable, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  accent?: boolean;
}

export function Card({ children, onPress, style, accent = false }: CardProps) {
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.card,
          accent && styles.cardAccent,
          pressed && styles.pressed,
          style,
        ]}
      >
        {children}
      </Pressable>
    );
  }
  return (
    <View style={[styles.card, accent && styles.cardAccent, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface1,
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.surface3,
  },
  cardAccent: {
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
    borderColor: colors.surface3,
  },
  pressed: {
    opacity: 0.85,
  },
});
