import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { colors } from '../../src/theme/colors';
import { fonts } from '../../src/theme/typography';
import { assessmentStore } from '../../src/lib/assessment-store';
import { PATHWAYS, type Pathway } from '../../src/data/pathways';
import { CIRCLES, type Circle } from '../../src/data/circles';

import { ScreenHeader } from '../../src/components/ScreenHeader';
import { Card } from '../../src/components/Card';

// ─── Matching helpers ─────────────────────────────────────────────────────────

function getMatchedPathways(jobTitle: string | null): Pathway[] {
  if (!jobTitle) return [PATHWAYS[0]];
  const t = jobTitle.toLowerCase();
  if (t.includes('paralegal') || t.includes('legal assistant')) return [PATHWAYS[2]];
  if (t.includes('data entry') || t.includes('bookkeeper') || t.includes('accounts payable'))
    return [PATHWAYS[3]];
  if (t.includes('claims') || t.includes('medical billing') || t.includes('medical records'))
    return [PATHWAYS[4]];
  if (
    t.includes('executive assistant') ||
    t.includes('administrative') ||
    t.includes('receptionist') ||
    t.includes('hr assistant') ||
    t.includes('recruiting')
  )
    return [PATHWAYS[1]];
  // customer service, call center, retail, marketing, analyst, content, default
  return [PATHWAYS[0]];
}

function getMatchedCircle(jobTitle: string | null): Circle {
  if (!jobTitle) return CIRCLES[0];
  const t = jobTitle.toLowerCase();
  if (t.includes('paralegal') || t.includes('legal'))
    return CIRCLES.find((c) => c.id === 'legal-manhattan')!;
  if (t.includes('medical billing') || t.includes('medical records'))
    return CIRCLES.find((c) => c.id === 'healthcare-admin')!;
  if (t.includes('retail'))
    return CIRCLES.find((c) => c.id === 'retail-bk-queens')!;
  if (
    t.includes('executive assistant') ||
    t.includes('administrative') ||
    t.includes('receptionist') ||
    t.includes('hr assistant') ||
    t.includes('recruiting')
  )
    return CIRCLES.find((c) => c.id === 'admin-queens')!;
  if (t.includes('call center'))
    return CIRCLES.find((c) => c.id === 'call-center-bk')!;
  return CIRCLES.find((c) => c.id === 'cs-brooklyn')!;
}

// Per-role headline: what makes this person's skills valuable
const ROLE_HEADLINES: Record<string, string> = {
  'Customer service rep': "You know how to read people — and that's something AI can't do.",
  'Executive assistant': "You keep complex things running. That's a rare skill, and it transfers.",
  'Administrative assistant': 'Your coordination skills are exactly what growing teams are hiring for.',
  'Receptionist': 'You manage relationships and information at the same time. That transfers.',
  'Paralegal': "You understand legal systems in ways machines still can't replicate.",
  'Legal assistant': 'Your legal instincts are valuable far beyond the firm.',
  'Data entry clerk': 'Your precision and eye for error is in high demand right now.',
  'Medical billing specialist': 'Your knowledge of healthcare systems is a real differentiator.',
  'Medical records clerk': 'You know healthcare workflows that AI is still getting wrong.',
  'Accounts payable clerk': 'Your financial accuracy is exactly what audit and QA teams need.',
  'Bookkeeper': 'Your financial fluency opens doors in ops, fintech, and beyond.',
  'Retail associate': 'Your frontline experience is something corporate teams actively recruit.',
  'Retail manager': 'You run operations under pressure. That skill scales.',
  'Call center agent': 'Your de-escalation and listening skills are genuinely rare.',
  'Claims processor': "Your domain expertise is the bottleneck insurtech companies can't hire fast enough.",
  'HR assistant': 'You understand people and process — that combination is hard to find.',
  'Marketing coordinator': "You move projects forward and communicate across teams. That's the job.",
  'Junior analyst': 'Your analytical instincts are exactly what data and ops teams need.',
  'Content moderator': "Your judgment under pressure is something algorithms still can't replace.",
  'Recruiting coordinator': 'You manage complexity and relationships at the same time. That scales.',
};

const DEFAULT_HEADLINE = "Your skills are more transferable than you think — here's where they go.";

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function ResultsScreen() {
  const answers = assessmentStore.getAnswers();
  const conversationResult = assessmentStore.getConversationResult();

  // Prefer conversation-derived data; fall back to form-based scoring
  const strengths = conversationResult?.strengths ?? assessmentStore.getScore().strengths;

  const pathways: Pathway[] = conversationResult?.pathwayIds?.length
    ? conversationResult.pathwayIds
        .map((id) => PATHWAYS.find((p) => p.id === id))
        .filter((p): p is Pathway => !!p)
    : getMatchedPathways(answers.jobTitle);

  const circle = getMatchedCircle(answers.jobTitle);

  const headline = conversationResult?.headline
    ?? (answers.jobTitle ? (ROLE_HEADLINES[answers.jobTitle] ?? DEFAULT_HEADLINE) : DEFAULT_HEADLINE);

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader
        onBack={() => router.replace('/')}
        rightElement={
          <Pressable onPress={() => router.replace('/')} hitSlop={8}>
            <Feather name="home" size={20} color={colors.alert} />
          </Pressable>
        }
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Hero ── */}
        <Text style={styles.eyebrow}>Your results</Text>
        {answers.jobTitle && (
          <Text style={styles.roleLabel}>{answers.jobTitle}</Text>
        )}
        <Text style={styles.headline}>{headline}</Text>

        {/* ── Strengths ── */}
        <Text style={styles.sectionLabel}>What you bring</Text>
        <View style={styles.strengthsBlock}>
          {strengths.map((s, i) => (
            <View key={i} style={styles.strengthItem}>
              <View style={styles.strengthAccent} />
              <Text style={styles.strengthText}>{s}</Text>
            </View>
          ))}
        </View>

        <View style={styles.divider} />

        {/* ── Adjacent roles ── */}
        <Text style={styles.sectionLabel}>Roles that need your skills</Text>
        {pathways.map((p) => (
          <Pressable
            key={p.id}
            onPress={() => router.push(`/pathways/${p.id}`)}
            style={({ pressed }) => [styles.pathwayCard, pressed && { opacity: 0.85 }]}
          >
            <View style={styles.pathwayTop}>
              <View style={styles.pathwayIcon}>
                <Feather name="compass" size={18} color={colors.primary} />
              </View>
              <View style={styles.pathwayMeta}>
                <Text style={styles.pathwayRole}>{p.toRole}</Text>
                <Text style={styles.pathwayWhy} numberOfLines={2}>{p.whyItWorks}</Text>
              </View>
              <Feather name="chevron-right" size={16} color={colors.alert} />
            </View>
            <View style={styles.pathwayStats}>
              <View style={styles.statPill}>
                <Text style={styles.statValue}>{p.skillOverlap}%</Text>
                <Text style={styles.statLabel}>skill match</Text>
              </View>
              <View style={styles.statPill}>
                <Text style={styles.statValue}>+{p.wagePremium}%</Text>
                <Text style={styles.statLabel}>typical pay</Text>
              </View>
              <View style={styles.statPill}>
                <Text style={styles.statValue}>{p.timeEstimate.split(' ')[0]}</Text>
                <Text style={styles.statLabel}>to get there</Text>
              </View>
            </View>
          </Pressable>
        ))}

        <Pressable
          onPress={() => router.push('/pathways')}
          style={styles.seeAllLink}
        >
          <Text style={styles.seeAllText}>See all adjacent roles</Text>
          <Feather name="arrow-right" size={14} color={colors.primary} />
        </Pressable>

        <View style={styles.divider} />

        {/* ── Circle match ── */}
        <Text style={styles.sectionLabel}>Your peer circle</Text>
        <Text style={styles.circleIntro}>
          We matched you with a group of people in a similar situation.
        </Text>
        <View style={styles.circleCard}>
          <View style={styles.circleCardTop}>
            <View style={styles.circleIcon}>
              <Feather name="users" size={20} color={colors.primary} />
            </View>
            <View style={styles.circleMeta}>
              <Text style={styles.circleName}>{circle.name}</Text>
              <Text style={styles.circleTagline}>{circle.tagline}</Text>
            </View>
          </View>

          <View style={styles.meetingRow}>
            <Feather
              name={circle.isVirtual ? 'video' : 'map-pin'}
              size={13}
              color={colors.primary}
            />
            <Text style={styles.meetingText}>
              {circle.nextMeeting} · {circle.location}
            </Text>
          </View>

          <View style={styles.facilitatorRow}>
            <Text style={styles.facilitatorText}>
              Facilitated by <Text style={styles.facilitatorName}>{circle.facilitator}</Text>
            </Text>
            <Text style={styles.memberCountText}>{circle.memberCount} members</Text>
          </View>

          <Pressable
            style={({ pressed }) => [styles.joinBtn, pressed && { opacity: 0.85 }]}
            onPress={() => router.push(`/circles/${circle.id}`)}
          >
            <Text style={styles.joinBtnText}>See this circle</Text>
            <Feather name="arrow-right" size={15} color={colors.bgBase} />
          </Pressable>
        </View>

        <View style={styles.divider} />

        {/* ── Office hours ── */}
        <Card
          onPress={() => router.push('/office-hours')}
          style={styles.officeCard}
          accent
        >
          <View style={styles.officeCardInner}>
            <View style={styles.officeIcon}>
              <Feather name="calendar" size={18} color={colors.primary} />
            </View>
            <View style={styles.officeText}>
              <Text style={styles.officeTitle}>Come to office hours</Text>
              <Text style={styles.officeSub}>
                Free drop-in at ShapeShifter Lab in Park Slope. No prep needed.
              </Text>
            </View>
            <Feather name="chevron-right" size={16} color={colors.alert} />
          </View>
        </Card>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgBase },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24 },

  eyebrow: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 10,
    letterSpacing: 3.5,
    textTransform: 'uppercase',
    color: colors.alert,
    marginBottom: 4,
    marginTop: 4,
  },
  roleLabel: {
    fontFamily: fonts.circularBook,
    fontSize: 14,
    color: colors.primary,
    marginBottom: 10,
  },
  headline: {
    fontFamily: fonts.circularBold,
    fontSize: 22,
    letterSpacing: -0.4,
    color: colors.textPrimary,
    lineHeight: 30,
    marginBottom: 28,
  },

  sectionLabel: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 10,
    letterSpacing: 3.5,
    textTransform: 'uppercase',
    color: colors.alert,
    marginBottom: 14,
  },

  // Strengths
  strengthsBlock: {
    gap: 10,
    marginBottom: 28,
  },
  strengthItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.surface1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.surface3,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  strengthAccent: {
    width: 3,
    height: 32,
    borderRadius: 2,
    backgroundColor: colors.primary,
    flexShrink: 0,
  },
  strengthText: {
    fontFamily: fonts.circularBold,
    fontSize: 16,
    color: colors.textPrimary,
    flex: 1,
    lineHeight: 22,
  },

  divider: {
    height: 1,
    backgroundColor: colors.surface3,
    marginBottom: 24,
  },

  // Pathways
  pathwayCard: {
    backgroundColor: colors.surface1,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.surface3,
    padding: 16,
    marginBottom: 10,
  },
  pathwayTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
  },
  pathwayIcon: {
    width: 36,
    height: 36,
    borderRadius: 9,
    backgroundColor: colors.surface3,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  pathwayMeta: {
    flex: 1,
    gap: 4,
  },
  pathwayRole: {
    fontFamily: fonts.circularBold,
    fontSize: 16,
    color: colors.textPrimary,
  },
  pathwayWhy: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.alert,
    lineHeight: 19,
  },
  pathwayStats: {
    flexDirection: 'row',
    gap: 8,
  },
  statPill: {
    flex: 1,
    backgroundColor: colors.surface2,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    gap: 2,
  },
  statValue: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 14,
    color: colors.textPrimary,
    letterSpacing: 0.5,
  },
  statLabel: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 8,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.alert,
  },

  seeAllLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 12,
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  seeAllText: {
    fontFamily: fonts.circularBook,
    fontSize: 14,
    color: colors.primary,
  },

  // Circle
  circleIntro: {
    fontFamily: fonts.circularBook,
    fontSize: 14,
    color: colors.alert,
    lineHeight: 21,
    marginBottom: 14,
    marginTop: -4,
  },
  circleCard: {
    backgroundColor: colors.surface1,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.surface3,
    padding: 18,
    marginBottom: 24,
  },
  circleCardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  circleIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.surface3,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  circleMeta: {
    flex: 1,
    gap: 3,
  },
  circleName: {
    fontFamily: fonts.circularBold,
    fontSize: 16,
    color: colors.textPrimary,
    lineHeight: 21,
  },
  circleTagline: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.alert,
  },
  meetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 8,
  },
  meetingText: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.textPrimary,
    flex: 1,
  },
  facilitatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  facilitatorText: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.alert,
  },
  facilitatorName: {
    fontFamily: fonts.circularBold,
    color: colors.alert,
  },
  memberCountText: {
    fontFamily: fonts.circularBook,
    fontSize: 12,
    color: colors.alert,
  },
  joinBtn: {
    backgroundColor: colors.primary,
    borderRadius: 11,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  joinBtnText: {
    fontFamily: fonts.circularBold,
    fontSize: 15,
    color: colors.bgBase,
  },

  // Office hours
  officeCard: {
    marginBottom: 10,
  },
  officeCardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  officeIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.surface3,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  officeText: {
    flex: 1,
    gap: 3,
  },
  officeTitle: {
    fontFamily: fonts.circularBold,
    fontSize: 15,
    color: colors.textPrimary,
  },
  officeSub: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.alert,
    lineHeight: 19,
  },
});
