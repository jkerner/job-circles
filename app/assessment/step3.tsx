import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { colors } from '../../src/theme/colors';
import { fonts } from '../../src/theme/typography';
import { TASKS } from '../../src/data/assessment';
import { assessmentStore } from '../../src/lib/assessment-store';
import { ProgressBar } from '../../src/components/ProgressBar';
import { SelectOption } from '../../src/components/SelectOption';
import { Button } from '../../src/components/Button';
import { ScreenHeader } from '../../src/components/ScreenHeader';

export default function Step3() {
  const [selected, setSelected] = useState<string[]>(
    assessmentStore.getAnswers().tasks,
  );

  function toggle(task: string) {
    setSelected((prev) =>
      prev.includes(task) ? prev.filter((t) => t !== task) : [...prev, task],
    );
  }

  function handleContinue() {
    assessmentStore.setTasks(selected);
    router.push('/assessment/step4');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader />
      <View style={styles.progress}>
        <ProgressBar step={3} total={6} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.label}>Step 4 of 6</Text>
        <Text style={styles.heading}>
          Which of these make up most of your day?
        </Text>
        <Text style={styles.sub}>Select all that apply.</Text>

        <View style={styles.options}>
          {TASKS.map((task) => (
            <SelectOption
              key={task}
              label={task}
              selected={selected.includes(task)}
              onPress={() => toggle(task)}
              multi
            />
          ))}
        </View>

        <View style={styles.footer}>
          <Button
            label="Continue"
            onPress={handleContinue}
            disabled={selected.length === 0}
          />
          <Button
            label="Skip"
            onPress={() => {
              assessmentStore.setTasks([]);
              router.push('/assessment/step4');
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
