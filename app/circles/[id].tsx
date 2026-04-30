import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Pressable,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { colors } from '../../src/theme/colors';
import { fonts } from '../../src/theme/typography';
import { CIRCLES } from '../../src/data/circles';
import { Button } from '../../src/components/Button';
import { ScreenHeader } from '../../src/components/ScreenHeader';

export default function CircleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const circle = CIRCLES.find((c) => c.id === id);

  if (!circle) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScreenHeader />
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Circle not found.</Text>
          <Button label="Back to circles" onPress={() => router.back()} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.heroSection}>
          <Text style={styles.circleName}>{circle.name}</Text>
          <Text style={styles.circleTagline}>{circle.tagline}</Text>

          {/* Member avatars */}
          <View style={styles.avatarRow}>
            {circle.members.map((m) => (
              <View
                key={m.id}
                style={[styles.avatar, { backgroundColor: m.color + '33', borderColor: m.color }]}
              >
                <Text style={[styles.avatarText, { color: m.color }]}>{m.initials}</Text>
              </View>
            ))}
            {circle.memberCount > circle.members.length && (
              <View style={[styles.avatar, styles.avatarMore]}>
                <Text style={styles.avatarMoreText}>
                  +{circle.memberCount - circle.members.length}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Meeting info */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Feather
                name={circle.isVirtual ? 'video' : 'map-pin'}
                size={16}
                color={colors.primary}
              />
            </View>
            <View style={styles.infoText}>
              <Text style={styles.infoLabel}>Next meeting</Text>
              <Text style={styles.infoValue}>{circle.nextMeeting}</Text>
            </View>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Feather name="navigation" size={16} color={colors.primary} />
            </View>
            <View style={styles.infoText}>
              <Text style={styles.infoLabel}>Location</Text>
              <Text style={styles.infoValue}>{circle.location}</Text>
            </View>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Feather name="message-square" size={16} color={colors.primary} />
            </View>
            <View style={styles.infoText}>
              <Text style={styles.infoLabel}>Language</Text>
              <Text style={styles.infoValue}>{circle.language}</Text>
            </View>
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>About this circle</Text>
          <Text style={styles.descText}>{circle.description}</Text>
        </View>

        {/* Recent activity */}
        <View style={styles.activityCard}>
          <Text style={styles.sectionLabel}>Recent activity</Text>
          <Text style={styles.activityText}>{circle.recentActivity}</Text>
        </View>

        {/* Facilitated by */}
        <View style={styles.facilitatorRow}>
          <View style={styles.facilitatorAvatar}>
            <Text style={styles.facilitatorInitials}>
              {circle.facilitator.split(' ').map((p) => p[0]).join('')}
            </Text>
          </View>
          <View>
            <Text style={styles.facilitatorLabel}>Facilitated by</Text>
            <Text style={styles.facilitatorName}>{circle.facilitator}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Tags */}
        <View style={styles.tagsRow}>
          {circle.tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>

        <View style={styles.ctaSection}>
          <Button
            label="Request to join"
            onPress={() => {}} // Mocked
          />
          <Text style={styles.ctaNote}>
            The facilitator will reach out within a day or two.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgBase },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 40 },

  heroSection: {
    marginBottom: 24,
    gap: 6,
  },
  circleName: {
    fontFamily: fonts.circularBold,
    fontSize: 26,
    letterSpacing: -0.5,
    color: colors.textPrimary,
  },
  circleTagline: {
    fontFamily: fonts.cormorantItalic,
    fontSize: 15,
    color: colors.data,
    marginBottom: 12,
  },
  avatarRow: {
    flexDirection: 'row',
    gap: -8,
    marginTop: 4,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -8,
  },
  avatarText: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 10,
    letterSpacing: 0.5,
  },
  avatarMore: {
    backgroundColor: colors.surface3,
    borderColor: colors.surface3,
    marginLeft: -8,
  },
  avatarMoreText: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 10,
    color: colors.alert,
  },

  infoCard: {
    backgroundColor: colors.surface1,
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.surface3,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 4,
  },
  infoIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.surface3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: { flex: 1 },
  infoLabel: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 9,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.alert,
    marginBottom: 2,
  },
  infoValue: {
    fontFamily: fonts.circularBold,
    fontSize: 14,
    color: colors.textPrimary,
  },
  infoDivider: {
    height: 1,
    backgroundColor: colors.surface3,
    marginVertical: 10,
  },

  section: { marginBottom: 24 },
  sectionLabel: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 9,
    letterSpacing: 2.5,
    textTransform: 'uppercase',
    color: colors.alert,
    marginBottom: 10,
  },
  descText: {
    fontFamily: fonts.circularBook,
    fontSize: 15,
    lineHeight: 24,
    color: colors.textPrimary,
    opacity: 0.88,
  },

  activityCard: {
    backgroundColor: colors.surface1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.surface3,
    borderLeftWidth: 3,
    borderLeftColor: colors.data,
  },
  activityText: {
    fontFamily: fonts.circularBook,
    fontSize: 14,
    lineHeight: 22,
    color: colors.data,
  },

  facilitatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  facilitatorAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  facilitatorInitials: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 12,
    color: colors.alert,
    letterSpacing: 1,
  },
  facilitatorLabel: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 9,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.alert,
    marginBottom: 2,
  },
  facilitatorName: {
    fontFamily: fonts.circularBold,
    fontSize: 15,
    color: colors.textPrimary,
  },

  divider: {
    height: 1,
    backgroundColor: colors.surface3,
    marginBottom: 16,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 28,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: colors.surface3,
    borderRadius: 6,
  },
  tagText: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 9,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.alert,
  },

  ctaSection: { gap: 10 },
  ctaNote: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.alert,
    textAlign: 'center',
  },

  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 20, padding: 24 },
  notFoundText: {
    fontFamily: fonts.circularBook,
    fontSize: 16,
    color: colors.alert,
  },
});
