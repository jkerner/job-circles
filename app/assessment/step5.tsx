import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { colors } from '../../src/theme/colors';
import { fonts } from '../../src/theme/typography';
import { TOOLS } from '../../src/data/assessment';
import { assessmentStore } from '../../src/lib/assessment-store';
import { ProgressBar } from '../../src/components/ProgressBar';
import { SelectOption } from '../../src/components/SelectOption';
import { Button } from '../../src/components/Button';
import { ScreenHeader } from '../../src/components/ScreenHeader';

export default function Step5() {
  const [selected, setSelected] = useState<string[]>(
    assessmentStore.getAnswers().tools,
  );

  function toggle(tool: string) {
    setSelected((prev) =>
      prev.includes(tool) ? prev.filter((t) => t !== tool) : [...prev, tool],
    );
  }

  function handleContinue() {
    assessmentStore.setTools(selected);
    router.push('/assessment/results');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader />
      <View style={styles.progress}>
        <ProgressBar step={5} total={6} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.label}>Step 6 of 6</Text>
        <Text style={styles.heading}>What tools do you use daily?</Text>
        <Text style={styles.sub}>Select all that apply.</Text>

        <View style={styles.options}>
          {TOOLS.map((tool) => (
            <SelectOption
              key={tool}
              label={tool}
              selected={selected.includes(tool)}
              onPress={() => toggle(tool)}
              multi
            />
          ))}
        </View>

        <View style={styles.footer}>
          <Button
            label="See my results"
            onPress={handleContinue}
          />
          <Button
            label="Skip"
            onPress={() => {
              assessmentStore.setTools([]);
              router.push('/assessment/results');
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
    marginBottom: 6,
  },
  sub: {
    fontFamily: fonts.circularBook,
    fontSize: 14,
    color: colors.alert,
    marginBottom: 24,
  },
  options: { gap: 0 },
  footer: { gap: 10, marginTop: 32 },
});
