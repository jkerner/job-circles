import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { colors } from '../../src/theme/colors';
import { fonts } from '../../src/theme/typography';
import { PATHWAYS } from '../../src/data/pathways';
import { Button } from '../../src/components/Button';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { Card } from '../../src/components/Card';

export default function PathwayDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const pathway = PATHWAYS.find((p) => p.id === id);

  if (!pathway) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScreenHeader />
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Pathway not found.</Text>
          <Button label="Back to pathways" onPress={() => router.back()} />
        </View>
      </SafeAreaView>
    );
  }

  const overlapColor =
    pathway.skillOverlap >= 70 ? colors.primary :
    pathway.skillOverlap >= 55 ? colors.data :
    colors.alert;

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Role transition hero */}
        <View style={styles.hero}>
          <Text style={styles.fromRole}>{pathway.fromRole}</Text>
          <View style={styles.arrowRow}>
            <View style={styles.arrowLine} />
            <Feather name="arrow-down" size={16} color={colors.primary} />
          </View>
          <Text style={styles.toRole}>{pathway.toRole}</Text>
          <Text style={styles.toRoleDesc}>{pathway.toRoleDescription}</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={[styles.statNum, { color: overlapColor }]}>
              {pathway.skillOverlap}%
            </Text>
            <Text style={styles.statLabel}>skill overlap</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={[styles.statNum, { color: colors.warm }]}>
              +{pathway.wagePremium}%
            </Text>
            <Text style={styles.statLabel}>typical wage</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statNum}>{pathway.medianSalaryNYC.split('–')[0]}</Text>
            <Text style={styles.statLabel}>NYC salary</Text>
          </View>
        </View>

        {/* Why it works */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Why this works</Text>
          <Card style={styles.whyCard}>
            <Text style={styles.whyText}>{pathway.whyItWorks}</Text>
          </Card>
        </View>

        {/* Skills you bring */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Skills you already have</Text>
          {pathway.skills.map((skill, i) => (
            <View key={i} style={styles.skillRow}>
              <Feather name="check" size={14} color={colors.primary} />
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>

        {/* Skills to develop */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>What you'd need to learn</Text>
          {pathway.newSkills.map((skill, i) => (
            <View key={i} style={styles.skillRow}>
              <Feather name="arrow-right" size={14} color={colors.data} />
              <Text style={[styles.skillText, { color: colors.alert }]}>{skill}</Text>
            </View>
          ))}
        </View>

        {/* Steps */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>How to get there</Text>
          {pathway.steps.map((step, i) => (
            <View key={i} style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{i + 1}</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDesc}>{step.description}</Text>
              </View>
            </View>
          ))}
          <View style={styles.timeRow}>
            <Feather name="clock" size={13} color={colors.alert} />
            <Text style={styles.timeText}>{pathway.timeEstimate}</Text>
          </View>
        </View>

        {/* Employers */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Sample employers in NYC</Text>
          <View style={styles.employersGrid}>
            {pathway.employers.map((e) => (
              <View key={e.name} style={styles.employerCard}>
                <Text style={styles.employerName}>{e.name}</Text>
                <Text style={styles.employerType}>{e.type}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Connected member */}
        {pathway.connectedMember && (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Someone who made this move</Text>
            <Card style={styles.memberCard}>
              <View style={styles.memberTop}>
                <View
                  style={[
                    styles.memberAvatar,
                    {
                      backgroundColor: pathway.connectedMember.color + '33',
                      borderColor: pathway.connectedMember.color,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.memberInitials,
                      { color: pathway.connectedMember.color },
                    ]}
                  >
                    {pathway.connectedMember.initials}
                  </Text>
                </View>
                <View style={styles.memberMeta}>
                  <Text style={styles.memberName}>{pathway.connectedMember.name}</Text>
                  <Text style={styles.memberFrom}>{pathway.connectedMember.from}</Text>
                  <Text style={styles.memberTo}>→ {pathway.connectedMember.to}</Text>
                </View>
              </View>
              <Text style={styles.memberQuote}>"{pathway.connectedMember.quote}"</Text>
            </Card>
          </View>
        )}

        <View style={styles.divider} />

        <Button
          label="Connect with someone on this path"
          onPress={() => router.push('/circles')}
        />
        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgBase },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 40 },

  hero: {
    marginBottom: 24,
    paddingTop: 4,
  },
  fromRole: {
    fontFamily: fonts.circularBook,
    fontSize: 15,
    color: colors.alert,
    marginBottom: 6,
  },
  arrowRow: {
    alignItems: 'center',
    marginVertical: 4,
    flexDirection: 'row',
    gap: 4,
  },
  arrowLine: {
    width: 1,
    height: 0,
  },
  toRole: {
    fontFamily: fonts.circularBold,
    fontSize: 28,
    letterSpacing: -0.6,
    color: colors.textPrimary,
    marginBottom: 10,
  },
  toRoleDesc: {
    fontFamily: fonts.circularBook,
    fontSize: 16,
    lineHeight: 25,
    color: colors.textPrimary,
    opacity: 0.85,
  },

  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.surface1,
    borderRadius: 14,
    padding: 18,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: colors.surface3,
  },
  stat: { flex: 1, alignItems: 'center', gap: 4 },
  statNum: {
    fontFamily: fonts.sqMarketLight,
    fontSize: 26,
    letterSpacing: -0.5,
    color: colors.textPrimary,
  },
  statLabel: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 8,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.alert,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: colors.surface3,
  },

  section: { marginBottom: 28 },
  sectionLabel: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 9,
    letterSpacing: 2.5,
    textTransform: 'uppercase',
    color: colors.alert,
    marginBottom: 12,
  },

  whyCard: {},
  whyText: {
    fontFamily: fonts.circularBook,
    fontSize: 15,
    lineHeight: 24,
    color: colors.textPrimary,
    opacity: 0.9,
  },

  skillRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 10,
  },
  skillText: {
    fontFamily: fonts.circularBook,
    fontSize: 15,
    color: colors.textPrimary,
    flex: 1,
    lineHeight: 22,
  },

  stepCard: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 16,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surface3,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 2,
  },
  stepNumberText: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 11,
    color: colors.primary,
  },
  stepContent: { flex: 1, gap: 4 },
  stepTitle: {
    fontFamily: fonts.circularBold,
    fontSize: 15,
    color: colors.textPrimary,
  },
  stepDesc: {
    fontFamily: fonts.circularBook,
    fontSize: 14,
    lineHeight: 21,
    color: colors.alert,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  timeText: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.alert,
  },

  employersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  employerCard: {
    backgroundColor: colors.surface1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.surface3,
    minWidth: 120,
  },
  employerName: {
    fontFamily: fonts.circularBold,
    fontSize: 13,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  employerType: {
    fontFamily: fonts.circularBook,
    fontSize: 11,
    color: colors.alert,
  },

  memberCard: {},
  memberTop: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
    alignItems: 'flex-start',
  },
  memberAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberInitials: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 13,
    letterSpacing: 0.5,
  },
  memberMeta: { flex: 1, gap: 2 },
  memberName: {
    fontFamily: fonts.circularBold,
    fontSize: 15,
    color: colors.textPrimary,
  },
  memberFrom: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.alert,
  },
  memberTo: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.primary,
  },
  memberQuote: {
    fontFamily: fonts.cormorantItalic,
    fontSize: 16,
    color: colors.data,
    lineHeight: 24,
  },

  divider: {
    height: 1,
    backgroundColor: colors.surface3,
    marginBottom: 20,
  },

  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 20, padding: 24 },
  notFoundText: {
    fontFamily: fonts.circularBook,
    fontSize: 16,
    color: colors.alert,
  },
});
