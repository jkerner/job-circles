import { View, Pressable, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';

interface ScreenHeaderProps {
  onBack?: () => void;
  showBack?: boolean;
  rightElement?: React.ReactNode;
  title?: string;
}

export function ScreenHeader({
  onBack,
  showBack = true,
  rightElement,
  title,
}: ScreenHeaderProps) {
  function handleBack() {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  }

  return (
    <View style={styles.header}>
      {showBack ? (
        <Pressable onPress={handleBack} hitSlop={8} style={styles.backButton}>
          <Feather name="arrow-left" size={20} color={colors.primary} />
        </Pressable>
      ) : (
        <View style={styles.placeholder} />
      )}
      {title ? (
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
      ) : (
        <View style={{ flex: 1 }} />
      )}
      {rightElement ?? <View style={styles.placeholder} />}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    gap: 12,
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    width: 36,
  },
  title: {
    flex: 1,
    fontFamily: fonts.circularBold,
    fontSize: 16,
    color: colors.textPrimary,
    textAlign: 'center',
  },
});
