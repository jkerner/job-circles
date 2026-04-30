import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { colors } from '../../src/theme/colors';
import { fonts } from '../../src/theme/typography';
import { LANGUAGES, BACKGROUNDS } from '../../src/data/assessment';
import { assessmentStore } from '../../src/lib/assessment-store';
import { ProgressBar } from '../../src/components/ProgressBar';
import { SelectOption } from '../../src/components/SelectOption';
import { Button } from '../../src/components/Button';
import { ScreenHeader } from '../../src/components/ScreenHeader';

export default function Step0() {
  const [language, setLanguageState] = useState<string | null>(null);
  const [customLanguage, setCustomLanguage] = useState('');
  const [background, setBackgroundState] = useState<string[]>([]);
  const [customBackground, setCustomBackground] = useState('');

  function toggleBackground(item: string) {
    setBackgroundState((prev) =>
      prev.includes(item) ? prev.filter((b) => b !== item) : [...prev, item],
    );
  }

  function handleContinue() {
    assessmentStore.setLanguage(language, customLanguage);
    assessmentStore.setBackground(background, customBackground);
    router.push('/assessment/step1');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScreenHeader />
        <View style={styles.progress}>
          <ProgressBar step={0} total={6} />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.label}>Step 1 of 6</Text>
          <Text style={styles.heading}>A little about you</Text>
          <Text style={styles.sub}>
            Optional — but it helps us match you with people who get it.
          </Text>

          {/* Language */}
          <Text style={styles.questionLabel}>
            What language are you most comfortable in?
          </Text>
          {LANGUAGES.map((lang) => (
            <SelectOption
              key={lang}
              label={lang}
              selected={language === lang}
              onPress={() => setLanguageState(lang === language ? null : lang)}
            />
          ))}
          <SelectOption
            label="Other"
            selected={language === 'Other'}
            onPress={() => setLanguageState(language === 'Other' ? null : 'Other')}
          />
          {language === 'Other' && (
            <TextInput
              style={styles.textInput}
              placeholder="Which language?"
              placeholderTextColor={colors.alert}
              value={customLanguage}
              onChangeText={setCustomLanguage}
            />
          )}

          <View style={styles.divider} />

          {/* Background */}
          <Text style={styles.questionLabel}>
            How would you describe your background?
          </Text>
          <Text style={styles.subQuestion}>Select as many as feel right.</Text>
          {BACKGROUNDS.map((bg) => (
            <SelectOption
              key={bg}
              label={bg}
              selected={background.includes(bg)}
              onPress={() => {
                if (bg === 'Prefer to self-describe') {
                  toggleBackground(bg);
                } else {
                  toggleBackground(bg);
                }
              }}
              multi
            />
          ))}
          {background.includes('Prefer to self-describe') && (
            <TextInput
              style={styles.textInput}
              placeholder="How would you describe yourself?"
              placeholderTextColor={colors.alert}
              value={customBackground}
              onChangeText={setCustomBackground}
            />
          )}

          <View style={styles.reassurance}>
            <Text style={styles.reassuranceText}>
              Your answers are private and only used to connect you with
              people in similar situations.
            </Text>
          </View>

          <View style={styles.footer}>
            <Button label="Continue" onPress={handleContinue} />
            <Button
              label="Skip for now"
              onPress={() => {
                assessmentStore.setLanguage(null);
                assessmentStore.setBackground([]);
                router.push('/assessment/step1');
              }}
              variant="ghost"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
    marginBottom: 8,
  },
  sub: {
    fontFamily: fonts.circularBook,
    fontSize: 15,
    color: colors.alert,
    marginBottom: 28,
    lineHeight: 22,
  },

  questionLabel: {
    fontFamily: fonts.circularBold,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: 14,
  },
  subQuestion: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.alert,
    marginBottom: 12,
    marginTop: -6,
  },

  textInput: {
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.surface3,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 13,
    color: colors.textPrimary,
    fontFamily: fonts.circularBook,
    fontSize: 16,
    marginTop: 4,
    marginBottom: 8,
  },

  divider: {
    height: 1,
    backgroundColor: colors.surface3,
    marginVertical: 28,
  },

  reassurance: {
    backgroundColor: colors.surface1,
    borderRadius: 10,
    padding: 14,
    marginTop: 20,
    marginBottom: 28,
    borderLeftWidth: 2,
    borderLeftColor: colors.data,
    borderWidth: 1,
    borderColor: colors.surface3,
  },
  reassuranceText: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.data,
    lineHeight: 20,
  },

  footer: { gap: 10 },
});
