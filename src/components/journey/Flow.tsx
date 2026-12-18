import type { ReactNode } from 'react';
import { Link } from 'expo-router';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts } from '../../theme/typography';
import { useJourney } from '../../lib/journey';

export const palette = {
  background: '#F6F6EF',
  ink: '#17332D',
  muted: '#435A51',
  primary: '#245648',
  white: '#FFFFFF',
  mint: '#DCEEE7',
  lilac: '#E7E9F6',
  paper: '#EBEFE7',
};

const pages = [
  { label: 'Snapshot', href: '/journey' },
  { label: 'Plan', href: '/journey/plan' },
  { label: 'Check-in', href: '/journey/check-in' },
  { label: 'Resources', href: '/journey/resources' },
] as const;

type Page = typeof pages[number]['label'];
type JourneyRoute = typeof pages[number]['href'];

export function Flow({ page, title, intro, children }: { page: Page; title: string; intro: string; children: ReactNode }) {
  const { ready, storageError } = useJourney();

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
          <View style={styles.frame}>
            <Text style={styles.name}>Whole Person Mapping</Text>
            <View style={styles.nav}>
              {pages.map(({ label, href }) => (
                <Link key={href} href={href} asChild>
                  <Pressable accessibilityRole="link" accessibilityState={{ selected: label === page }} style={({ pressed }) => [styles.tab, label === page && styles.currentTab, pressed && styles.pressed]}>
                    <Text style={styles.tabLabel}>{label}</Text>
                  </Pressable>
                </Link>
              ))}
            </View>
            <View style={styles.heading}>
              <Text accessibilityRole="header" style={styles.title}>{title}</Text>
              <Text style={styles.intro}>{intro}</Text>
            </View>
            {storageError && page !== 'Resources' && <Text accessibilityRole="alert" style={styles.error}>Your device couldn’t save your responses. Keep this page open to keep working.</Text>}
            {ready || page === 'Resources' ? children : <Text style={styles.intro}>Loading your responses…</Text>}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function ContinueLink({ href, label }: { href: JourneyRoute; label: string }) {
  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="link" style={({ pressed }) => [styles.primary, pressed && styles.pressed]}>
        <Text style={styles.primaryLabel}>{label}</Text>
      </Pressable>
    </Link>
  );
}

export function PrimaryButton({ label, onPress, disabled = false }: { label: string; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled} style={({ pressed }) => [styles.primary, (pressed || disabled) && styles.pressed]}>
      <Text style={styles.primaryLabel}>{label}</Text>
    </Pressable>
  );
}

export function Field({ label, value, onChangeText, multiline = false, placeholder }: {
  label: string; value: string; onChangeText: (text: string) => void; multiline?: boolean; placeholder?: string;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={palette.muted}
        multiline={multiline}
        maxLength={multiline ? 1500 : 240}
        style={[styles.input, multiline && styles.multiline]}
      />
    </View>
  );
}

export const flowStyles = StyleSheet.create({
  block: { borderRadius: 20, padding: 20, gap: 12, backgroundColor: palette.mint },
  body: { fontFamily: fonts.circularBook, color: palette.muted, fontSize: 16, lineHeight: 23 },
  label: { fontFamily: fonts.circularBold, color: palette.ink, fontSize: 18, lineHeight: 23 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { minHeight: 44, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFFAD', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  chosen: { backgroundColor: palette.primary },
  chipText: { fontFamily: fonts.circularMedium, color: palette.ink, fontSize: 15 },
  chosenText: { color: palette.white },
  link: { fontFamily: fonts.circularMedium, color: palette.primary, fontSize: 16, lineHeight: 23, textDecorationLine: 'underline' },
  error: { color: '#923827', fontFamily: fonts.circularMedium, fontSize: 16, lineHeight: 22 },
});

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.background },
  scroll: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 56 },
  frame: { width: '100%', maxWidth: 740, alignSelf: 'center', gap: 16 },
  name: { fontFamily: fonts.circularBold, color: palette.primary, fontSize: 18, letterSpacing: -0.2 },
  nav: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  tab: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 12, borderRadius: 12 },
  currentTab: { backgroundColor: palette.mint },
  tabLabel: { fontFamily: fonts.circularMedium, color: palette.ink, fontSize: 15 },
  heading: { paddingTop: 8, paddingBottom: 3, gap: 6 },
  title: { fontFamily: fonts.circularBold, color: palette.ink, fontSize: 40, lineHeight: 47, letterSpacing: -1.2 },
  intro: { fontFamily: fonts.circularBook, color: palette.muted, fontSize: 17, lineHeight: 24 },
  error: { ...flowStyles.error },
  primary: { minHeight: 50, backgroundColor: palette.primary, alignSelf: 'flex-start', justifyContent: 'center', paddingVertical: 12, paddingHorizontal: 22, borderRadius: 14 },
  primaryLabel: { color: palette.white, fontFamily: fonts.circularBold, fontSize: 17 },
  pressed: { opacity: 0.72 },
  field: { gap: 7 },
  label: { ...flowStyles.label, fontSize: 16 },
  input: { minHeight: 48, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, backgroundColor: palette.white, color: palette.ink, fontFamily: fonts.circularBook, fontSize: 17 },
  multiline: { minHeight: 86, textAlignVertical: 'top' },
});
