import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Pressable,
  Linking,
} from 'react-native';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { colors } from '../src/theme/colors';
import { fonts } from '../src/theme/typography';
import { Button } from '../src/components/Button';

const SLOTS = [
  { day: 'Monday', date: 'May 5', times: ['10:00 AM', '11:00 AM', '2:00 PM'] },
  { day: 'Tuesday', date: 'May 6', times: ['10:00 AM', '11:00 AM', '1:00 PM', '3:00 PM'] },
  { day: 'Wednesday', date: 'May 7', times: ['9:00 AM', '11:00 AM', '2:00 PM'] },
  { day: 'Thursday', date: 'May 8', times: ['10:00 AM', '1:00 PM', '3:00 PM'] },
  { day: 'Friday', date: 'May 9', times: ['10:00 AM', '11:00 AM'] },
];

export default function OfficeHoursScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      {/* Drag handle */}
      <View style={styles.handle} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <Text style={styles.heading}>Book office hours</Text>
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <Feather name="x" size={20} color={colors.alert} />
          </Pressable>
        </View>

        {/* Location */}
        <View style={styles.locationCard}>
          <View style={styles.locationRow}>
            <Feather name="map-pin" size={16} color={colors.primary} />
            <View style={styles.locationText}>
              <Text style={styles.locationName}>ShapeShifter Lab</Text>
              <Text style={styles.locationAddress}>
                218 4th Ave, Park Slope, Brooklyn, NY 11215
              </Text>
            </View>
            <Pressable
              onPress={() =>
                Linking.openURL(
                  'https://maps.apple.com/?address=218+4th+Ave,+Brooklyn,+NY',
                )
              }
              hitSlop={8}
            >
              <Text style={styles.mapLink}>Map</Text>
            </Pressable>
          </View>
          <View style={styles.locationDetail}>
            <Feather name="clock" size={13} color={colors.alert} />
            <Text style={styles.locationDetailText}>Weekdays 9 AM – 4 PM</Text>
          </View>
        </View>

        <Text style={styles.sub}>
          30-minute sessions. No prep needed — just show up and talk through where things stand.
        </Text>

        {/* Calendar slots (mocked) */}
        <Text style={styles.sectionLabel}>Available times — this week</Text>

        {SLOTS.map((slot) => (
          <View key={slot.day} style={styles.dayBlock}>
            <View style={styles.dayHeader}>
              <Text style={styles.dayName}>{slot.day}</Text>
              <Text style={styles.dayDate}>{slot.date}</Text>
            </View>
            <View style={styles.timesRow}>
              {slot.times.map((time) => (
                <Pressable
                  key={time}
                  style={({ pressed }) => [
                    styles.timeChip,
                    pressed && styles.timeChipPressed,
                  ]}
                  onPress={() => {}}
                >
                  <Text style={styles.timeText}>{time}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.note}>
          <Feather name="info" size={13} color={colors.data} />
          <Text style={styles.noteText}>
            Mocked calendar — in the real app, selecting a time will confirm your slot via text.
          </Text>
        </View>

        <View style={styles.divider} />

        <Button label="Close" onPress={() => router.back()} variant="secondary" />
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface2, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.surface3,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 4,
  },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24, paddingBottom: 40 },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  heading: {
    fontFamily: fonts.circularBold,
    fontSize: 22,
    letterSpacing: -0.4,
    color: colors.textPrimary,
  },

  locationCard: {
    backgroundColor: colors.surface1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.surface3,
    gap: 10,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  locationText: { flex: 1, gap: 2 },
  locationName: {
    fontFamily: fonts.circularBold,
    fontSize: 15,
    color: colors.textPrimary,
  },
  locationAddress: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.alert,
    lineHeight: 19,
  },
  mapLink: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 9,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.primary,
  },
  locationDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  locationDetailText: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.alert,
  },

  sub: {
    fontFamily: fonts.circularBook,
    fontSize: 15,
    color: colors.textPrimary,
    opacity: 0.8,
    lineHeight: 23,
    marginBottom: 24,
  },

  sectionLabel: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 9,
    letterSpacing: 2.5,
    textTransform: 'uppercase',
    color: colors.alert,
    marginBottom: 14,
  },

  dayBlock: {
    marginBottom: 18,
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginBottom: 8,
  },
  dayName: {
    fontFamily: fonts.circularBold,
    fontSize: 14,
    color: colors.textPrimary,
  },
  dayDate: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.alert,
  },
  timesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeChip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    backgroundColor: colors.surface1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.surface3,
  },
  timeChipPressed: {
    backgroundColor: colors.primary + '22',
    borderColor: colors.primary,
  },
  timeText: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 11,
    letterSpacing: 1,
    color: colors.textPrimary,
  },

  note: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-start',
    marginTop: 8,
    marginBottom: 4,
    backgroundColor: colors.surface1,
    borderRadius: 8,
    padding: 12,
  },
  noteText: {
    fontFamily: fonts.circularBook,
    fontSize: 12,
    color: colors.data,
    flex: 1,
    lineHeight: 18,
  },

  divider: {
    height: 1,
    backgroundColor: colors.surface3,
    marginVertical: 20,
  },
});
