import { useState } from 'react';
import { Link, router } from 'expo-router';
import { Text, View } from 'react-native';
import { ContinueLink, Field, Flow, PrimaryButton, flowStyles } from '../../src/components/journey/Flow';
import { palette } from '../../src/theme/journey';
import { areas, emptyPlan, setPlan, useJourney } from '../../src/lib/journey';

export default function PlanScreen() {
  const { journey } = useJourney();
  const focus = areas.find(({ id }) => id === journey.focus);
  const plan = focus ? journey.plans[focus.id] ?? emptyPlan : emptyPlan;
  const [submitted, setSubmitted] = useState(false);
  const complete = Boolean(plan.goal.trim() && plan.action.trim() && plan.when.trim());

  return (
    <Flow page="Plan" title="Make a plan" intro={focus ? focus.label : 'Choose an area in your snapshot to get started.'}>
      {focus ? (
        <>
          <View style={[flowStyles.block, { backgroundColor: focus.color }]}>
            <Field label="What do you want to change?" value={plan.goal} onChangeText={(value) => setPlan(focus.id, 'goal', value)} />
            <Field label="What could you try? (optional)" value={plan.options} onChangeText={(value) => setPlan(focus.id, 'options', value)} multiline />
            <Link href="/journey/resources" style={flowStyles.link}>Try the blank Core Values worksheet</Link>
          </View>
          <View style={[flowStyles.block, { backgroundColor: palette.paper }]}>
            <Field label="What will you do first?" value={plan.action} onChangeText={(value) => setPlan(focus.id, 'action', value)} />
            <Field label="When will you do it?" placeholder="e.g. Saturday morning" value={plan.when} onChangeText={(value) => setPlan(focus.id, 'when', value)} />
          </View>
          {submitted && !complete && <Text accessibilityRole="alert" style={flowStyles.error}>Add a goal, a first action and when you’ll do it.</Text>}
          <PrimaryButton label="Continue to check-in" onPress={() => {
            if (complete) router.push('/journey/check-in');
            else setSubmitted(true);
          }} />
        </>
      ) : <ContinueLink href="/journey" label="Go to your snapshot" />}
    </Flow>
  );
}
