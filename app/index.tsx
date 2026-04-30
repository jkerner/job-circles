import { View, Text, StyleSheet, Pressable, SafeAreaView, Animated } from 'react-native';
import { useRef, useEffect } from 'react';
import { router } from 'expo-router';
import { colors } from '../src/theme/colors';
import { fonts } from '../src/theme/typography';
import { Button } from '../src/components/Button';
import { assessmentStore } from '../src/lib/assessment-store';

export default function WelcomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    assessmentStore.reset();
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Top spacer */}
        <View style={{ flex: 1 }} />

        {/* Logo / wordmark */}
        <Animated.View
          style={[
            styles.hero,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <Text style={styles.wordmark}>Job Circles</Text>
          <Text style={styles.tagline}>
            find your people. figure out what's next.
          </Text>
        </Animated.View>

        {/* Main copy */}
        <Animated.View
          style={[
            styles.copy,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <Text style={styles.body}>
            AI is changing a lot of jobs quietly — the responsibilities, the
            tools, sometimes the headcount. Job Circles helps you understand
            how it's affecting yours, and connect with people who are working
            through the same thing.
          </Text>
        </Animated.View>

        <View style={{ flex: 1.5 }} />

        {/* CTAs */}
        <Animated.View style={[styles.actions, { opacity: fadeAnim }]}>
          <Button
            label="Start your assessment  ·  5 min"
            onPress={() => router.push('/assessment/step0')}
          />
          <Pressable
            onPress={() => router.push('/circles')}
            style={styles.secondaryLink}
            hitSlop={8}
          >
            <Text style={styles.secondaryText}>I already have an account</Text>
          </Pressable>
        </Animated.View>

        <View style={styles.bottomPad} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bgBase,
  },
  container: {
    flex: 1,
    paddingHorizontal: 28,
  },
  hero: {
    marginBottom: 32,
  },
  wordmark: {
    fontFamily: fonts.circularBlack,
    fontSize: 40,
    letterSpacing: -1,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  tagline: {
    fontFamily: fonts.cormorantItalic,
    fontSize: 17,
    color: colors.data,
    letterSpacing: 0.2,
  },
  copy: {
    maxWidth: 360,
  },
  body: {
    fontFamily: fonts.circularBook,
    fontSize: 18,
    lineHeight: 29,
    color: colors.textPrimary,
    opacity: 0.88,
  },
  actions: {
    gap: 16,
  },
  secondaryLink: {
    alignSelf: 'center',
    paddingVertical: 8,
  },
  secondaryText: {
    fontFamily: fonts.circularBook,
    fontSize: 14,
    color: colors.alert,
    textDecorationLine: 'underline',
  },
  bottomPad: {
    height: 24,
  },
});
