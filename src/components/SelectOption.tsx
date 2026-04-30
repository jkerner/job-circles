import { Pressable, Text, StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';

interface SelectOptionProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  multi?: boolean;
}

export function SelectOption({ label, selected, onPress, multi = false }: SelectOptionProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={4}
      style={({ pressed }) => [
        styles.option,
        selected && styles.optionSelected,
        pressed && styles.optionPressed,
      ]}
    >
      <View style={[styles.indicator, multi ? styles.checkbox : styles.radio, selected && styles.indicatorSelected]}>
        {selected && <View style={multi ? styles.checkmark : styles.dot} />}
      </View>
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.surface3,
    backgroundColor: colors.surface1,
    marginBottom: 8,
    gap: 12,
    minHeight: 52,
  },
  optionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.surface2,
  },
  optionPressed: {
    opacity: 0.8,
  },

  indicator: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.surface3,
  },
  radio: {
    borderRadius: 10,
  },
  checkbox: {
    borderRadius: 5,
  },
  indicatorSelected: {
    borderColor: colors.primary,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  checkmark: {
    width: 10,
    height: 10,
    borderRadius: 2,
    backgroundColor: colors.primary,
  },

  label: {
    fontFamily: fonts.circularBook,
    fontSize: 16,
    color: colors.textPrimary,
    flex: 1,
    lineHeight: 22,
  },
  labelSelected: {
    color: colors.textPrimary,
  },
});
