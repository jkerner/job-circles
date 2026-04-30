import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { colors } from '../../src/theme/colors';
import { fonts } from '../../src/theme/typography';
import { PATHWAYS, type Pathway } from '../../src/data/pathways';
import { ScreenHeader } from '../../src/components/ScreenHeader';

export default function PathwaysScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader />
      <FlatList
        data={PATHWAYS}
        keyExtractor={(p) => p.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerSection}>
            <Text style={styles.heading}>Where your skills go next.</Text>
            <Text style={styles.sub}>
              Real adjacent roles, with honest skill overlap and wage data for NYC.
            </Text>
          </View>
        }
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <PathwayCard pathway={item} />}
      />
    </SafeAreaView>
  );
}

function PathwayCard({ pathway }: { pathway: Pathway }) {
  const overlapColor =
    pathway.skillOverlap >= 70 ? colors.primary :
    pathway.skillOverlap >= 55 ? colors.data :
    colors.alert;

  return (
    <Pressable
      onPress={() => router.push(`/pathways/${pathway.id}`)}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
    >
      {/* Role transition */}
      <View style={styles.roleTransition}>
        <View style={styles.roleChip}>
          <Text style={styles.roleChipText}>{pathway.fromRole}</Text>
        </View>
        <Feather name="arrow-right" size={14} color={colors.alert} />
        <View style={[styles.roleChip, styles.roleChipTo]}>
          <Text style={[styles.roleChipText, styles.roleChipToText]}>{pathway.toRole}</Text>
        </View>
      </View>

      <Text style={styles.toRoleDesc} numberOfLines={2}>
        {pathway.toRoleDescription}
      </Text>

      {/* Stats row */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={[styles.statNumber, { color: overlapColor }]}>
            {pathway.skillOverlap}%
          </Text>
          <Text style={styles.statLabel}>skill overlap</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={[styles.statNumber, { color: colors.warm }]}>
            +{pathway.wagePremium}%
          </Text>
          <Text style={styles.statLabel}>avg. wage</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{pathway.timeEstimate.split(' ')[0]}</Text>
          <Text style={styles.statLabel}>to first work</Text>
        </View>
      </View>

      {/* Employers */}
      <View style={styles.employersRow}>
        {pathway.employers.slice(0, 3).map((e) => (
          <View key={e.name} style={styles.employer}>
            <Text style={styles.employerText}>{e.name}</Text>
          </View>
        ))}
        {pathway.employers.length > 3 && (
          <View style={styles.employer}>
            <Text style={styles.employerText}>+{pathway.employers.length - 3} more</Text>
          </View>
        )}
      </View>

      <View style={styles.cardFooter}>
        <Text style={styles.seeMore}>See full pathway</Text>
        <Feather name="arrow-right" size={14} color={colors.primary} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgBase },
  list: { paddingHorizontal: 24, paddingBottom: 40, gap: 12 },

  headerSection: {
    marginBottom: 24,
    paddingTop: 4,
  },
  heading: {
    fontFamily: fonts.circularBold,
    fontSize: 28,
    letterSpacing: -0.6,
    color: colors.textPrimary,
    marginBottom: 6,
  },
  sub: {
    fontFamily: fonts.circularBook,
    fontSize: 14,
    color: colors.alert,
    lineHeight: 21,
  },

  card: {
    backgroundColor: colors.surface1,
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.surface3,
    gap: 14,
  },

  roleTransition: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  roleChip: {
    backgroundColor: colors.surface3,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  roleChipText: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 9,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.alert,
  },
  roleChipTo: {
    backgroundColor: colors.primary + '22',
    borderWidth: 1,
    borderColor: colors.primary + '44',
  },
  roleChipToText: {
    color: colors.primary,
  },

  toRoleDesc: {
    fontFamily: fonts.circularBook,
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 21,
    opacity: 0.85,
  },

  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface2,
    borderRadius: 10,
    padding: 14,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  statNumber: {
    fontFamily: fonts.sqMarketLight,
    fontSize: 22,
    letterSpacing: -0.5,
    color: colors.textPrimary,
  },
  statLabel: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 8,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.alert,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: colors.surface3,
  },

  employersRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  employer: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    backgroundColor: colors.surface3,
    borderRadius: 6,
  },
  employerText: {
    fontFamily: fonts.circularBook,
    fontSize: 12,
    color: colors.alert,
  },

  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  seeMore: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 9,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.primary,
  },
});
