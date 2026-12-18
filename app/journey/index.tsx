import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { ContinueLink, Flow, flowStyles } from '../../src/components/journey/Flow';
import { palette } from '../../src/theme/journey';
import { SnapshotVoice } from '../../src/components/journey/SnapshotVoice';
import { areas, setFocus, setRating, useJourney } from '../../src/lib/journey';

const ratings = [1, 2, 3, 4, 5] as const;

export default function SnapshotScreen() {
  const { journey } = useJourney();
  const wide = useWindowDimensions().width >= 620;

  return (
    <Flow page="Snapshot" title="Current snapshot" intro="Rate how each area feels today. Skip any you’d like.">
      <Text style={flowStyles.body}>1 = needs attention · 5 = feels good</Text>
      <View style={styles.ratings}>
        {areas.map((area) => (
          <View key={area.id} style={[flowStyles.block, styles.rating, wide && styles.wideRating, { backgroundColor: area.color }]}>
            <View style={styles.area}>
              <Text style={flowStyles.label}>{area.label}</Text>
              <Text style={flowStyles.body}>{area.hint}</Text>
            </View>
            <View style={styles.scale}>
              {ratings.map((rating) => {
                const selected = journey.ratings[area.id] === rating;
                return (
                  <Pressable key={rating} accessibilityRole="button" accessibilityLabel={`${area.label}, ${rating} out of 5`} accessibilityState={{ selected }}
                    onPress={() => setRating(area.id, rating)} style={[flowStyles.chip, styles.score, selected && flowStyles.chosen]}>
                    <Text style={[flowStyles.chipText, selected && flowStyles.chosenText]}>{rating}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}
      </View>
      <View style={[flowStyles.block, styles.focus]}>
        <Text accessibilityRole="header" style={flowStyles.label}>Which area do you want to focus on?</Text>
        <View style={flowStyles.chipRow}>
          {areas.map(({ id, label }) => {
            const selected = journey.focus === id;
            return (
              <Pressable key={id} accessibilityRole="button" accessibilityState={{ selected }} onPress={() => setFocus(id)} style={[flowStyles.chip, selected && flowStyles.chosen]}>
                <Text style={[flowStyles.chipText, selected && flowStyles.chosenText]}>{label}</Text>
              </Pressable>
            );
          })}
        </View>
        {journey.focus && <ContinueLink href="/journey/plan" label="Continue to your plan" />}
      </View>
      <SnapshotVoice value={journey.voice} />
    </Flow>
  );
}

const styles = StyleSheet.create({
  ratings: { gap: 10 },
  rating: { gap: 9, paddingVertical: 13, paddingHorizontal: 16 },
  wideRating: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  area: { gap: 2, flexShrink: 1 },
  scale: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  score: { width: 44, paddingHorizontal: 0 },
  focus: { backgroundColor: palette.paper },
});
