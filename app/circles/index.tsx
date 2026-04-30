import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Pressable,
  FlatList,
} from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { colors } from '../../src/theme/colors';
import { fonts } from '../../src/theme/typography';
import {
  CIRCLES,
  ROLE_FILTERS,
  NEIGHBORHOOD_FILTERS,
  STAGE_FILTERS,
  LANGUAGE_FILTERS,
  type Circle,
} from '../../src/data/circles';
import { ScreenHeader } from '../../src/components/ScreenHeader';

type FilterType = 'role' | 'neighborhood' | 'stage' | 'language';

export default function CirclesScreen() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('role');
  const [roleFilter, setRoleFilter] = useState('All roles');
  const [neighborhoodFilter, setNeighborhoodFilter] = useState('All neighborhoods');
  const [stageFilter, setStageFilter] = useState('All stages');
  const [languageFilter, setLanguageFilter] = useState('All languages');

  const filterOptions: Record<FilterType, string[]> = {
    role: ROLE_FILTERS,
    neighborhood: NEIGHBORHOOD_FILTERS,
    stage: STAGE_FILTERS,
    language: LANGUAGE_FILTERS,
  };

  const activeValue = {
    role: roleFilter,
    neighborhood: neighborhoodFilter,
    stage: stageFilter,
    language: languageFilter,
  }[activeFilter];

  function setActiveValue(val: string) {
    if (activeFilter === 'role') setRoleFilter(val);
    else if (activeFilter === 'neighborhood') setNeighborhoodFilter(val);
    else if (activeFilter === 'stage') setStageFilter(val);
    else setLanguageFilter(val);
  }

  const filtered = CIRCLES.filter((c) => {
    if (roleFilter !== 'All roles' && c.roleFilter !== roleFilter) return false;
    if (neighborhoodFilter !== 'All neighborhoods') {
      const isVirtualFilter = neighborhoodFilter === 'Virtual';
      if (isVirtualFilter && !c.isVirtual) return false;
      if (!isVirtualFilter && c.neighborhoodFilter !== neighborhoodFilter) return false;
    }
    if (stageFilter !== 'All stages' && c.stageFilter !== stageFilter) return false;
    if (languageFilter === 'English only' && c.language !== 'English') return false;
    if (languageFilter === 'Bilingual' && !c.language.includes('/')) return false;
    return true;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader />

      <View style={styles.headerSection}>
        <Text style={styles.heading}>Find your people.</Text>
        <Text style={styles.sub}>
          Small groups meeting in Park Slope and online. All free.
        </Text>
      </View>

      {/* Filter type chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterChips}
      >
        {(['role', 'neighborhood', 'stage', 'language'] as FilterType[]).map((f) => (
          <Pressable
            key={f}
            onPress={() => setActiveFilter(f)}
            style={[styles.chip, activeFilter === f && styles.chipActive]}
          >
            <Text style={[styles.chipText, activeFilter === f && styles.chipTextActive]}>
              {f === 'role' ? 'By role' :
               f === 'neighborhood' ? 'By neighborhood' :
               f === 'stage' ? 'By stage' : 'By language'}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Filter values */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterValues}
        style={styles.filterValuesScroll}
      >
        {filterOptions[activeFilter].map((val) => (
          <Pressable
            key={val}
            onPress={() => setActiveValue(val)}
            style={[
              styles.filterValueChip,
              activeValue === val && styles.filterValueChipActive,
            ]}
          >
            <Text
              style={[
                styles.filterValueText,
                activeValue === val && styles.filterValueTextActive,
              ]}
            >
              {val}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Results count */}
      <View style={styles.resultsRow}>
        <Text style={styles.resultsCount}>
          {filtered.length} circle{filtered.length !== 1 ? 's' : ''}
        </Text>
      </View>

      {/* Circle cards */}
      <FlatList
        data={filtered}
        keyExtractor={(c) => c.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <CircleCard circle={item} />}
        ListEmptyComponent={<EmptyState />}
      />
    </SafeAreaView>
  );
}

function CircleCard({ circle }: { circle: Circle }) {
  return (
    <Pressable
      onPress={() => router.push(`/circles/${circle.id}`)}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
    >
      <View style={styles.cardTop}>
        <View style={styles.cardTitle}>
          <Text style={styles.circleName}>{circle.name}</Text>
          <Text style={styles.circleTagline}>{circle.tagline}</Text>
        </View>
        <View style={[styles.memberCount, circle.isVirtual && styles.memberCountVirtual]}>
          <Feather
            name={circle.isVirtual ? 'video' : 'map-pin'}
            size={11}
            color={circle.isVirtual ? colors.data : colors.primary}
          />
          <Text style={[styles.memberCountText, circle.isVirtual && styles.memberCountTextVirtual]}>
            {circle.memberCount}
          </Text>
        </View>
      </View>

      <Text style={styles.circleDesc} numberOfLines={2}>
        {circle.description}
      </Text>

      <View style={styles.cardMeta}>
        <View style={styles.metaRow}>
          <Feather name="clock" size={12} color={colors.alert} />
          <Text style={styles.metaText}>{circle.nextMeeting}</Text>
        </View>
        <View style={styles.metaRow}>
          <Feather name="map-pin" size={12} color={colors.alert} />
          <Text style={styles.metaText}>{circle.location}</Text>
        </View>
      </View>

      {/* Tags */}
      <View style={styles.tags}>
        {circle.tags.slice(0, 3).map((tag) => (
          <View key={tag} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
        {circle.language !== 'English' && (
          <View style={[styles.tag, styles.tagLang]}>
            <Text style={[styles.tagText, styles.tagTextLang]}>{circle.language}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

function EmptyState() {
  return (
    <View style={styles.empty}>
      <Feather name="search" size={28} color={colors.surface3} />
      <Text style={styles.emptyText}>No circles match these filters.</Text>
      <Text style={styles.emptySubText}>Try removing a filter or two.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgBase },

  headerSection: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  heading: {
    fontFamily: fonts.circularBold,
    fontSize: 28,
    letterSpacing: -0.6,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  sub: {
    fontFamily: fonts.circularBook,
    fontSize: 14,
    color: colors.alert,
  },

  // Filter chips (type)
  filterChips: {
    paddingHorizontal: 24,
    gap: 8,
    paddingBottom: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: colors.surface3,
    backgroundColor: colors.surface1,
  },
  chipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.surface2,
  },
  chipText: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 10,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.alert,
  },
  chipTextActive: {
    color: colors.primary,
  },

  // Filter values
  filterValuesScroll: { maxHeight: 44 },
  filterValues: {
    paddingHorizontal: 24,
    gap: 6,
    alignItems: 'center',
  },
  filterValueChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'transparent',
  },
  filterValueChipActive: {
    backgroundColor: colors.surface2,
  },
  filterValueText: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.alert,
  },
  filterValueTextActive: {
    fontFamily: fonts.circularBold,
    color: colors.textPrimary,
  },

  resultsRow: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 4,
  },
  resultsCount: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 9,
    letterSpacing: 2.5,
    textTransform: 'uppercase',
    color: colors.surface3,
  },

  list: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 10,
    paddingTop: 8,
  },

  card: {
    backgroundColor: colors.surface1,
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.surface3,
    gap: 12,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  cardTitle: { flex: 1, gap: 2 },
  circleName: {
    fontFamily: fonts.circularBold,
    fontSize: 16,
    color: colors.textPrimary,
    letterSpacing: -0.3,
  },
  circleTagline: {
    fontFamily: fonts.circularBook,
    fontSize: 12,
    color: colors.alert,
  },
  memberCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.surface3,
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  memberCountVirtual: {
    backgroundColor: colors.surface2,
  },
  memberCountText: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 10,
    color: colors.primary,
    letterSpacing: 1,
  },
  memberCountTextVirtual: {
    color: colors.data,
  },

  circleDesc: {
    fontFamily: fonts.circularBook,
    fontSize: 14,
    color: colors.alert,
    lineHeight: 21,
  },

  cardMeta: { gap: 5 },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.alert,
  },

  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    backgroundColor: colors.surface3,
    borderRadius: 6,
  },
  tagLang: {
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.data + '44',
  },
  tagText: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 9,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.alert,
  },
  tagTextLang: {
    color: colors.data,
  },

  empty: {
    alignItems: 'center',
    paddingTop: 60,
    gap: 10,
  },
  emptyText: {
    fontFamily: fonts.circularBold,
    fontSize: 16,
    color: colors.alert,
    marginTop: 8,
  },
  emptySubText: {
    fontFamily: fonts.circularBook,
    fontSize: 14,
    color: colors.surface3,
  },
});
