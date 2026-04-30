import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Dimensions,
  Pressable,
  Animated,
} from 'react-native';
import { useRef, useEffect } from 'react';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { colors } from '../../src/theme/colors';
import { fonts } from '../../src/theme/typography';
import { assessmentStore } from '../../src/lib/assessment-store';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { Card } from '../../src/components/Card';

const SCREEN_WIDTH = Dimensions.get('window').width;
const BAR_WIDTH = SCREEN_WIDTH - 48;

const ZONE_LABELS = ['Lower', 'Moderate', 'Higher'];
const ZONE_COLORS = [colors.data, colors.primary, colors.warm];
// Zone widths as fractions: 0–44 = low, 45–67 = medium, 68–100 = high
const ZONE_WIDTHS = [0.44, 0.23, 0.33];

export default function ResultsScreen() {
  const result = assessmentStore.getScore();
  const { score, zone, summary, strengths } = result;
  const answers = assessmentStore.getAnswers();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scoreAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(scoreAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const markerLeft = (score / 100) * BAR_WIDTH - 7;

  const zoneLabel =
    zone === 'low' ? 'Lower exposure' :
    zone === 'medium' ? 'Moderate exposure' :
    'Higher exposure';

  const zoneColor =
    zone === 'low' ? colors.data :
    zone === 'medium' ? colors.primary :
    colors.warm;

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
        {/* Eyebrow */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={styles.eyebrow}>Your results</Text>
          {answers.jobTitle && (
            <Text style={styles.roleLabel}>{answers.jobTitle}</Text>
          )}
        </Animated.View>

        {/* Score display */}
        <Animated.View
          style={[styles.scoreBlock, { opacity: scoreAnim }]}
        >
          <Text style={styles.scoreNumber}>{score}</Text>
          <View style={styles.scoreMeta}>
            <View style={[styles.zonePill, { backgroundColor: zoneColor + '22', borderColor: zoneColor }]}>
              <Text style={[styles.zonePillText, { color: zoneColor }]}>
                {zoneLabel}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Exposure bar */}
        <Animated.View style={[styles.barSection, { opacity: scoreAnim }]}>
          <View style={styles.barTrack}>
            {ZONE_WIDTHS.map((w, i) => (
              <View
                key={i}
                style={[
                  styles.barZone,
                  {
                    width: BAR_WIDTH * w,
                    backgroundColor: ZONE_COLORS[i],
                    opacity: 0.55,
                    borderRadius: i === 0 ? 4 : i === 2 ? 4 : 0,
                    marginRight: i < 2 ? 2 : 0,
                  },
                ]}
              />
            ))}
            {/* Score marker */}
            <View
              style={[
                styles.marker,
                { left: Math.max(2, Math.min(markerLeft, BAR_WIDTH - 14)) },
              ]}
            />
          </View>
          <View style={styles.barLabels}>
            {ZONE_LABELS.map((l, i) => (
              <Text key={l} style={[styles.barLabel, i === 1 && styles.barLabelCenter]}>
                {l}
              </Text>
            ))}
          </View>
        </Animated.View>

        {/* Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryText}>{summary}</Text>
        </View>

        {/* Strengths */}
        {strengths.length > 0 && (
          <View style={styles.strengthsSection}>
            <Text style={styles.sectionLabel}>What you bring</Text>
            {strengths.map((s, i) => (
              <View key={i} style={styles.strengthRow}>
                <View style={styles.strengthDot} />
                <Text style={styles.strengthText}>{s}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.divider} />

        {/* Next steps */}
        <Text style={styles.sectionLabel}>What would you like to do?</Text>

        <Card
          onPress={() => router.push('/circles')}
          style={styles.actionCard}
          accent
        >
          <View style={styles.actionCardInner}>
            <View style={styles.actionIcon}>
              <Feather name="users" size={20} color={colors.primary} />
            </View>
            <View style={styles.actionText}>
              <Text style={styles.actionTitle}>Join a peer circle</Text>
              <Text style={styles.actionSub}>
                Small groups of people in similar situations, meeting in Park Slope and online.
              </Text>
            </View>
            <Feather name="chevron-right" size={18} color={colors.alert} />
          </View>
        </Card>

        <Card
          onPress={() => router.push('/pathways')}
          style={styles.actionCard}
          accent
        >
          <View style={styles.actionCardInner}>
            <View style={styles.actionIcon}>
              <Feather name="compass" size={20} color={colors.primary} />
            </View>
            <View style={styles.actionText}>
              <Text style={styles.actionTitle}>Explore adjacent roles</Text>
              <Text style={styles.actionSub}>
                See where your skills go next — with real employers and real wage data.
              </Text>
            </View>
            <Feather name="chevron-right" size={18} color={colors.alert} />
          </View>
        </Card>

        <Card
          onPress={() => router.push('/office-hours')}
          style={styles.actionCard}
          accent
        >
          <View style={styles.actionCardInner}>
            <View style={styles.actionIcon}>
              <Feather name="calendar" size={20} color={colors.primary} />
            </View>
            <View style={styles.actionText}>
              <Text style={styles.actionTitle}>Book office hours</Text>
              <Text style={styles.actionSub}>
                Come in person to ShapeShifter Lab in Park Slope. Free, no prep needed.
              </Text>
            </View>
            <Feather name="chevron-right" size={18} color={colors.alert} />
          </View>
        </Card>

        <View style={{ height: 32 }} />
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
    color: colors.alert,
    marginBottom: 8,
  },

  scoreBlock: {
    marginTop: 8,
    marginBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  scoreNumber: {
    fontFamily: fonts.sqMarketLight,
    fontSize: 80,
    letterSpacing: -2,
    color: colors.textPrimary,
    lineHeight: 88,
  },
  scoreMeta: {
    flex: 1,
    gap: 8,
  },
  zonePill: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  zonePillText: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 10,
    letterSpacing: 2.5,
    textTransform: 'uppercase',
  },

  barSection: {
    marginBottom: 28,
  },
  barTrack: {
    height: 10,
    flexDirection: 'row',
    borderRadius: 5,
    overflow: 'visible',
    marginBottom: 8,
    position: 'relative',
  },
  barZone: {
    height: 10,
  },
  marker: {
    position: 'absolute',
    top: -3,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.textPrimary,
    borderWidth: 2,
    borderColor: colors.bgBase,
    shadowColor: colors.textPrimary,
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  barLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  barLabel: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 9,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.alert,
  },
  barLabelCenter: {
    // middle label
  },

  summaryCard: {
    backgroundColor: colors.surface1,
    borderRadius: 14,
    padding: 18,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.surface3,
  },
  summaryText: {
    fontFamily: fonts.circularBook,
    fontSize: 16,
    lineHeight: 26,
    color: colors.textPrimary,
  },

  strengthsSection: {
    marginBottom: 24,
    gap: 10,
  },
  sectionLabel: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 10,
    letterSpacing: 3.5,
    textTransform: 'uppercase',
    color: colors.alert,
    marginBottom: 12,
  },
  strengthRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  strengthDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginTop: 6,
    flexShrink: 0,
  },
  strengthText: {
    fontFamily: fonts.circularBook,
    fontSize: 15,
    color: colors.textPrimary,
    flex: 1,
    lineHeight: 22,
  },

  divider: {
    height: 1,
    backgroundColor: colors.surface3,
    marginBottom: 24,
  },

  actionCard: {
    marginBottom: 10,
  },
  actionCardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.surface3,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  actionText: {
    flex: 1,
    gap: 3,
  },
  actionTitle: {
    fontFamily: fonts.circularBold,
    fontSize: 15,
    color: colors.textPrimary,
  },
  actionSub: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.alert,
    lineHeight: 19,
  },
});
