import type { ReactNode } from 'react';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { journeyFonts, palette } from '../../theme/journey';
import { useJourney } from '../../lib/journey';

const pages = [
  { label: 'Snapshot', href: '/journey', icon: 'compass' },
  { label: 'Plan', href: '/journey/plan', icon: 'edit-3' },
  { label: 'Check-in', href: '/journey/check-in', icon: 'check-circle' },
  { label: 'Resources', href: '/journey/resources', icon: 'book-open' },
] as const;

type Page = typeof pages[number]['label'];
type JourneyRoute = typeof pages[number]['href'];

export function Flow({ page, title, intro, children }: { page: Page; title: string; intro: string; children: ReactNode }) {
  const { ready, storageError } = useJourney();

  return (
    <LinearGradient
      colors={[palette.background, palette.peachWash, palette.limeWash]}
      locations={[0, 0.58, 1]}
      style={styles.screen}
    >
      <SafeAreaView style={styles.screen}>
        <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
            <View style={styles.frame}>
              <View style={styles.heading}>
                <Text style={styles.name}>Whole Person Mapping</Text>
                <Text accessibilityRole="header" style={styles.title}>{title}</Text>
                <Text style={styles.intro}>{intro}</Text>
              </View>
              {storageError && page !== 'Resources' && <Text accessibilityRole="alert" style={flowStyles.error}>Your device couldn’t save your responses. Keep this page open to keep working.</Text>}
              {ready || page === 'Resources' ? children : <Text style={styles.intro}>Loading your responses…</Text>}
            </View>
          </ScrollView>
          <View style={styles.footer}>
            <View style={styles.nav}>
              {pages.map(({ label, href, icon }) => {
                const selected = label === page;
                return (
                  <Link key={href} href={href} asChild>
                    <Pressable
                      accessibilityRole="link"
                      accessibilityLabel={label}
                      accessibilityState={{ selected }}
                      style={styles.tab}
                    >
                      <Feather name={icon} size={18} color={selected ? palette.mint : palette.card} accessible={false} />
                      <Text style={[styles.tabLabel, selected && styles.activeTabLabel]}>{label}</Text>
                    </Pressable>
                  </Link>
                );
              })}
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

export function ContinueLink({ href, label }: { href: JourneyRoute; label: string }) {
  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="link" style={styles.primary}>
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
  block: { borderRadius: 24, padding: 20, gap: 14, backgroundColor: palette.card },
  body: { fontFamily: journeyFonts.regular, color: palette.muted, fontSize: 16, lineHeight: 24 },
  label: { fontFamily: journeyFonts.medium, color: palette.ink, fontSize: 18, lineHeight: 24 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { minHeight: 44, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.chip, borderRadius: 24, paddingHorizontal: 14, paddingVertical: 8 },
  chosen: { backgroundColor: palette.mint },
  chipText: { fontFamily: journeyFonts.medium, color: palette.ink, fontSize: 15 },
  chosenText: { fontFamily: journeyFonts.semibold },
  link: { fontFamily: journeyFonts.medium, color: palette.primary, fontSize: 16, lineHeight: 24, textDecorationLine: 'underline' },
  error: { color: palette.primary, fontFamily: journeyFonts.medium, fontSize: 16, lineHeight: 24 },
});

const contentWidth = 600;

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 28, paddingBottom: 20 },
  frame: { width: '100%', maxWidth: contentWidth, alignSelf: 'center', gap: 16 },
  name: { fontFamily: journeyFonts.semibold, color: palette.primary, fontSize: 14, lineHeight: 20, marginBottom: 8 },
  heading: { paddingTop: 4, paddingBottom: 4, gap: 6 },
  title: { fontFamily: journeyFonts.semibold, color: palette.ink, fontSize: 38, lineHeight: 46 },
  intro: { fontFamily: journeyFonts.regular, color: palette.muted, fontSize: 16, lineHeight: 24 },
  footer: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 14 },
  nav: { width: '100%', maxWidth: contentWidth, alignSelf: 'center', flexDirection: 'row', borderRadius: 26, backgroundColor: palette.ink, paddingHorizontal: 4 },
  tab: { flex: 1, minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingVertical: 5, gap: 3 },
  tabLabel: { fontFamily: journeyFonts.medium, color: palette.card, fontSize: 12, lineHeight: 16, textAlign: 'center' },
  activeTabLabel: { color: palette.mint, fontFamily: journeyFonts.semibold },
  primary: { minHeight: 52, backgroundColor: palette.primary, alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, paddingHorizontal: 22, borderRadius: 26 },
  primaryLabel: { color: palette.background, fontFamily: journeyFonts.semibold, fontSize: 16, lineHeight: 24, textAlign: 'center' },
  pressed: { opacity: 0.72 },
  field: { gap: 7 },
  label: { ...flowStyles.label, fontSize: 16 },
  input: { minHeight: 48, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 18, backgroundColor: palette.white, color: palette.ink, fontFamily: journeyFonts.regular, fontSize: 16, lineHeight: 24 },
  multiline: { minHeight: 86, textAlignVertical: 'top' },
});
