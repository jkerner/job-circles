import { View, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

interface ProgressBarProps {
  step: number;   // 0-based current step
  total: number;  // total steps
}

export function ProgressBar({ step, total }: ProgressBarProps) {
  return (
    <View style={styles.track}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.segment,
            i < total - 1 && styles.segmentGap,
            i <= step ? styles.filled : styles.empty,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    height: 3,
  },
  segment: {
    flex: 1,
    borderRadius: 2,
  },
  segmentGap: {
    marginRight: 4,
  },
  filled: {
    backgroundColor: colors.primary,
  },
  empty: {
    backgroundColor: colors.surface3,
  },
});
