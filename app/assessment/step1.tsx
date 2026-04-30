import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { colors } from '../../src/theme/colors';
import { fonts } from '../../src/theme/typography';
import { JOB_TITLES } from '../../src/data/assessment';
import { assessmentStore } from '../../src/lib/assessment-store';
import { ProgressBar } from '../../src/components/ProgressBar';
import { ScreenHeader } from '../../src/components/ScreenHeader';

export default function Step1() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(
    assessmentStore.getAnswers().jobTitle,
  );

  const filtered = query.trim().length > 0
    ? JOB_TITLES.filter((t) =>
        t.toLowerCase().includes(query.toLowerCase()),
      )
    : JOB_TITLES;

  function handleSelect(title: string) {
    setSelected(title);
    assessmentStore.setJobTitle(title);
    router.push('/assessment/step2');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScreenHeader />
        <View style={styles.progress}>
          <ProgressBar step={1} total={6} />
        </View>

        <View style={styles.header}>
          <Text style={styles.label}>Step 2 of 6</Text>
          <Text style={styles.heading}>What's your current job?</Text>
        </View>

        {/* Search input */}
        <View style={styles.searchWrap}>
          <Feather name="search" size={16} color={colors.alert} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search roles..."
            placeholderTextColor={colors.alert}
            value={query}
            onChangeText={setQuery}
            autoFocus={false}
            returnKeyType="done"
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')} hitSlop={8}>
              <Feather name="x" size={16} color={colors.alert} />
            </Pressable>
          )}
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {filtered.map((title) => (
            <Pressable
              key={title}
              onPress={() => handleSelect(title)}
              style={({ pressed }) => [
                styles.item,
                selected === title && styles.itemSelected,
                pressed && styles.itemPressed,
              ]}
            >
              <Text
                style={[
                  styles.itemText,
                  selected === title && styles.itemTextSelected,
                ]}
              >
                {title}
              </Text>
              {selected === title && (
                <Feather name="check" size={16} color={colors.primary} />
              )}
            </Pressable>
          ))}

          {/* My role isn't here — always at bottom */}
          {query.trim().length === 0 || filtered.length === 0 ? (
            <Pressable
              onPress={() => router.push('/assessment/step1-not-listed')}
              style={({ pressed }) => [
                styles.item,
                styles.notListed,
                pressed && styles.itemPressed,
              ]}
            >
              <Text style={styles.notListedText}>My role isn't here</Text>
              <Feather name="arrow-right" size={16} color={colors.alert} />
            </Pressable>
          ) : null}

          {filtered.length === 0 && query.trim().length > 0 && (
            <>
              <Text style={styles.noResults}>No matches for "{query}"</Text>
              <Pressable
                onPress={() => router.push('/assessment/step1-not-listed')}
                style={({ pressed }) => [
                  styles.item,
                  styles.notListed,
                  pressed && styles.itemPressed,
                ]}
              >
                <Text style={styles.notListedText}>My role isn't here</Text>
                <Feather name="arrow-right" size={16} color={colors.alert} />
              </Pressable>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgBase },
  progress: { paddingHorizontal: 24, paddingBottom: 8 },
  header: { paddingHorizontal: 24, paddingBottom: 16 },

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
  },

  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 24,
    marginBottom: 12,
    backgroundColor: colors.surface1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.surface3,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  searchIcon: {},
  searchInput: {
    flex: 1,
    fontFamily: fonts.circularBook,
    fontSize: 16,
    color: colors.textPrimary,
  },

  scroll: { flex: 1 },
  list: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 6,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 16,
    backgroundColor: colors.surface1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.surface3,
    minHeight: 52,
  },
  itemSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.surface2,
  },
  itemPressed: { opacity: 0.8 },
  itemText: {
    fontFamily: fonts.circularBook,
    fontSize: 16,
    color: colors.textPrimary,
    flex: 1,
  },
  itemTextSelected: {
    fontFamily: fonts.circularBold,
  },

  notListed: {
    marginTop: 8,
    borderStyle: 'dashed',
    borderColor: colors.alert,
    opacity: 0.7,
  },
  notListedText: {
    fontFamily: fonts.circularBook,
    fontSize: 16,
    color: colors.alert,
    flex: 1,
  },

  noResults: {
    fontFamily: fonts.circularBook,
    fontSize: 14,
    color: colors.alert,
    textAlign: 'center',
    paddingVertical: 16,
  },
});
