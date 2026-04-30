import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { colors } from '../../src/theme/colors';
import { fonts } from '../../src/theme/typography';
import { Button } from '../../src/components/Button';
import { ScreenHeader } from '../../src/components/ScreenHeader';

export default function Step1NotListed() {
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    // Mocked — no real backend
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScreenHeader />
        <View style={styles.confirmation}>
          <Text style={styles.confirmEmoji}>✓</Text>
          <Text style={styles.confirmHeading}>Thank you.</Text>
          <Text style={styles.confirmBody}>
            We'll be in touch as we expand to more roles.
          </Text>

          <View style={styles.divider} />

          <Text style={styles.softCta}>
            In the meantime, you can still browse circles and pathways.
          </Text>

          <View style={styles.ctaGroup}>
            <Button
              label="Browse circles"
              onPress={() => router.replace('/circles')}
            />
            <Button
              label="Explore pathways"
              onPress={() => router.replace('/pathways')}
              variant="secondary"
            />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScreenHeader />
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.eyebrow}>We're just getting started</Text>
          <Text style={styles.heading}>We'd like to know your work.</Text>
          <Text style={styles.body}>
            Job Circles is launching with knowledge and customer-facing roles,
            and we're expanding from there. Tell us what you do — we'll let you
            know when we've built for your work.
          </Text>

          <Text style={styles.inputLabel}>What's your current role?</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Lab technician, graphic designer..."
            placeholderTextColor={colors.alert}
            value={role}
            onChangeText={setRole}
            returnKeyType="next"
          />

          <Text style={styles.inputLabel}>Email (optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="you@email.com"
            placeholderTextColor={colors.alert}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="done"
          />

          <View style={styles.actions}>
            <Button
              label="Submit"
              onPress={handleSubmit}
              disabled={role.trim().length === 0}
            />
            <Button
              label="Back"
              onPress={() => router.back()}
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
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 40 },

  eyebrow: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 10,
    letterSpacing: 3.5,
    textTransform: 'uppercase',
    color: colors.alert,
    marginBottom: 10,
    marginTop: 4,
  },
  heading: {
    fontFamily: fonts.circularBold,
    fontSize: 26,
    letterSpacing: -0.5,
    color: colors.textPrimary,
    marginBottom: 12,
  },
  body: {
    fontFamily: fonts.circularBook,
    fontSize: 16,
    lineHeight: 25,
    color: colors.textPrimary,
    opacity: 0.85,
    marginBottom: 32,
  },

  inputLabel: {
    fontFamily: fonts.circularBold,
    fontSize: 14,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.surface3,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: colors.textPrimary,
    fontFamily: fonts.circularBook,
    fontSize: 16,
    marginBottom: 20,
  },

  actions: { gap: 10, marginTop: 8 },

  // Confirmation
  confirmation: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  confirmEmoji: {
    fontSize: 36,
    color: colors.primary,
    marginBottom: 16,
    fontFamily: fonts.circularBold,
  },
  confirmHeading: {
    fontFamily: fonts.circularBold,
    fontSize: 28,
    color: colors.textPrimary,
    marginBottom: 10,
  },
  confirmBody: {
    fontFamily: fonts.circularBook,
    fontSize: 17,
    lineHeight: 26,
    color: colors.textPrimary,
    opacity: 0.85,
  },
  divider: {
    height: 1,
    backgroundColor: colors.surface3,
    marginVertical: 28,
  },
  softCta: {
    fontFamily: fonts.circularBook,
    fontSize: 15,
    color: colors.alert,
    marginBottom: 24,
    lineHeight: 22,
  },
  ctaGroup: { gap: 12 },
});
