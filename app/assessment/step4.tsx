import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { colors } from '../../src/theme/colors';
import { fonts } from '../../src/theme/typography';
import { TEAM_CHANGE_OPTIONS } from '../../src/data/assessment';
import { assessmentStore } from '../../src/lib/assessment-store';
import { ProgressBar } from '../../src/components/ProgressBar';
import { SelectOption } from '../../src/components/SelectOption';
import { Button } from '../../src/components/Button';
import { ScreenHeader } from '../../src/components/ScreenHeader';

export default function Step4() {
  const [selected, setSelected] = useState<string | null>(
    assessmentStore.getAnswers().teamChange,
  );

  function handleContinue() {
    assessmentStore.setTeamChange(selected as any);
    router.push('/assessment/step5');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader />
      <View style={styles.progress}>
        <ProgressBar step={4} total={6} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.label}>Step 5 of 6</Text>
        <Text style={styles.heading}>
          How has your team changed in the last year?
        </Text>

        <View style={styles.options}>
          {TEAM_CHANGE_OPTIONS.map((opt) => (
            <SelectOption
              key={opt.value}
              label={opt.label}
              selected={selected === opt.value}
              onPress={() => setSelected(opt.value)}
            />
          ))}
        </View>

        <View style={styles.footer}>
          <Button
            label="Continue"
            onPress={handleContinue}
            disabled={!selected}
          />
          <Button
            label="Skip"
            onPress={() => {
              assessmentStore.setTeamChange(null);
              router.push('/assessment/step5');
            }}
            variant="ghost"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgBase },
  progress: { paddingHorizontal: 24, paddingBottom: 8 },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 40 },

  label: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 10,
    letterSpacing: 3.5,
    textTransform: 'uppercase',
    color: colors.alert,
    marginBottom: 8,
    marginTop: 4,
  },
  heading: {
    fontFamily: fonts.circularBold,
    fontSize: 26,
    letterSpacing: -0.5,
    color: colors.textPrimary,
    marginBottom: 28,
  },
  options: { gap: 0 },
  footer: { gap: 10, marginTop: 32 },
});
