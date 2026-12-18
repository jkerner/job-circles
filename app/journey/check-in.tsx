import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { ContinueLink, Field, Flow, PrimaryButton, flowStyles } from '../../src/components/journey/Flow';
import { palette } from '../../src/theme/journey';
import { areas, CheckInDraft, CheckInStatus, emptyCheckIn, saveCheckIn, useJourney } from '../../src/lib/journey';

const statuses: readonly CheckInStatus[] = ['Not started', 'In progress', 'Done', 'Changed direction'];

export default function CheckInScreen() {
  const { journey } = useJourney();
  const focus = areas.find(({ id }) => id === journey.focus);
  const plan = focus ? journey.plans[focus.id] : undefined;
  const action = plan?.action.trim();
  const previous = focus ? journey.checkIns[focus.id] : undefined;
  const hasPlan = focus && plan && action && plan.goal.trim() && plan.when.trim();

  return (
    <Flow page="Check-in" title="Check in" intro={hasPlan ? 'See what happened and decide what comes next.' : 'Make a plan before checking in.'}>
      {hasPlan ? (
        <>
          <View style={[flowStyles.block, { backgroundColor: focus.color }]}>
            <Text style={flowStyles.body}>Your next step · {focus.label}</Text>
            <Text style={flowStyles.label}>{action}</Text>
            <Text style={flowStyles.body}>{plan.when}</Text>
          </View>
          <CheckInForm key={`${focus.id}:${action}`} initial={previous?.action === action ? previous : emptyCheckIn}
            onSave={(draft) => saveCheckIn(focus.id, action, draft)} />
          {previous && previous.action !== action && (
            <View style={[flowStyles.block, { backgroundColor: palette.paper }]}>
              <Text style={flowStyles.label}>Previous check-in</Text>
              <Text style={flowStyles.body}>{previous.action} · {previous.status}</Text>
              {previous.outcome ? <Text style={flowStyles.body}>{previous.outcome}</Text> : null}
              {previous.next ? <Text style={flowStyles.body}>{previous.next}</Text> : null}
            </View>
          )}
        </>
      ) : <ContinueLink href={focus ? '/journey/plan' : '/journey'} label={focus ? 'Go to your plan' : 'Go to your snapshot'} />}
    </Flow>
  );
}

function CheckInForm({ initial, onSave }: { initial: CheckInDraft; onSave: (draft: CheckInDraft) => Promise<boolean> }) {
  const [draft, setDraft] = useState(initial);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  function change(update: Partial<CheckInDraft>) {
    setMessage('');
    setDraft((current) => ({ ...current, ...update }));
  }

  return (
    <>
      <View style={[flowStyles.block, { backgroundColor: palette.paper }]}>
        <Text accessibilityRole="header" style={flowStyles.label}>Did you take your next step?</Text>
        <View style={flowStyles.chipRow}>
          {statuses.map((status) => (
            <Pressable key={status} accessibilityRole="button" accessibilityState={{ selected: status === draft.status }} onPress={() => change({ status })}
              style={[flowStyles.chip, status === draft.status && flowStyles.chosen]}>
              <Text style={[flowStyles.chipText, status === draft.status && flowStyles.chosenText]}>{status}</Text>
            </Pressable>
          ))}
        </View>
        <Field label="What happened? (optional)" value={draft.outcome} onChangeText={(outcome) => change({ outcome })} multiline />
        <Field label="What will you do next? (optional)" value={draft.next} onChangeText={(next) => change({ next })} multiline />
      </View>
      <PrimaryButton label={saving ? 'Saving…' : 'Save check-in'} disabled={saving} onPress={async () => {
        if (!draft.status) {
          setMessage('Choose a status before saving.');
          return;
        }
        setSaving(true);
        const saved = await onSave(draft);
        setMessage(saved ? 'Check-in saved.' : 'Check-in couldn’t be saved to this device.');
        setSaving(false);
      }} />
      {message && (
        <Text accessibilityLiveRegion="polite" style={message === 'Check-in saved.' ? flowStyles.body : flowStyles.error}>{message}</Text>
      )}
    </>
  );
}
