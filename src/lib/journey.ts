import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useSyncExternalStore } from 'react';

export const areas = [
  { id: 'health', label: 'Health & Wellbeing', hint: 'Body, energy and emotional health', color: '#DCEEE7' },
  { id: 'work', label: 'Work & Learning', hint: 'Work, skills and curiosity', color: '#E3E7F7' },
  { id: 'security', label: 'Financial Security', hint: 'Money, stability and resources', color: '#F7EBD1' },
  { id: 'relationships', label: 'Relationships & Belonging', hint: 'People, community and connection', color: '#F4E2E1' },
  { id: 'purpose', label: 'Purpose & Meaning', hint: 'What matters and what you contribute', color: '#EDE4F6' },
] as const;

type AreaId = typeof areas[number]['id'];
export type Rating = 1 | 2 | 3 | 4 | 5;
export type CheckInStatus = 'Not started' | 'In progress' | 'Done' | 'Changed direction';
export type VoiceNote = { durationMillis: number; nativeUri?: string };
type Plan = { goal: string; options: string; action: string; when: string };
export type CheckInDraft = { status: CheckInStatus | null; outcome: string; next: string };
type CheckIn = CheckInDraft & { savedAt: string; action: string; area: AreaId };

type Journey = {
  ratings: Partial<Record<AreaId, Rating>>;
  focus: AreaId | null;
  voice: VoiceNote | null;
  plans: Partial<Record<AreaId, Plan>>;
  checkIns: Partial<Record<AreaId, CheckIn>>;
};

export const emptyPlan: Plan = { goal: '', options: '', action: '', when: '' };
export const emptyCheckIn: CheckInDraft = { status: null, outcome: '', next: '' };
const emptyJourney: Journey = { ratings: {}, focus: null, voice: null, plans: {}, checkIns: {} };
const storageKey = 'whole-person-mapping-pilot-v1';

let state = { journey: emptyJourney, ready: false, storageError: false };
let loading: Promise<void> | undefined;
let pendingWrite = Promise.resolve();
const listeners = new Set<() => void>();

function publish(next: typeof state) {
  state = next;
  listeners.forEach((listener) => listener());
}

function hydrate() {
  loading ??= AsyncStorage.getItem(storageKey).then((saved) => {
    const journey = saved ? { ...emptyJourney, ...JSON.parse(saved) } : emptyJourney;
    publish({ journey, ready: true, storageError: false });
  }).catch(() => publish({ ...state, ready: true, storageError: true }));
}

function update(journey: Journey) {
  publish({ ...state, journey });
  const write = pendingWrite.then(async () => {
    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(journey));
      if (state.storageError) publish({ ...state, storageError: false });
      return true;
    } catch {
      if (!state.storageError) publish({ ...state, storageError: true });
      return false;
    }
  });
  pendingWrite = write.then(() => {});
  return write;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
const getSnapshot = () => state;

export function useJourney() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  useEffect(hydrate, []);
  return snapshot;
}

export function setRating(area: AreaId, rating: Rating) {
  const { journey } = state;
  const ratings = { ...journey.ratings };
  if (ratings[area] === rating) delete ratings[area];
  else ratings[area] = rating;
  update({ ...journey, ratings });
}

export function setFocus(focus: AreaId) {
  update({ ...state.journey, focus });
}

export function setVoice(voice: VoiceNote | null) {
  update({ ...state.journey, voice });
}

export function setPlan(area: AreaId, field: keyof Plan, value: string) {
  const { journey } = state;
  const plan = journey.plans[area] ?? emptyPlan;
  update({ ...journey, plans: { ...journey.plans, [area]: { ...plan, [field]: value } } });
}

export function saveCheckIn(area: AreaId, action: string, draft: CheckInDraft) {
  const { journey } = state;
  const entry = { ...draft, action, area, savedAt: new Date().toISOString() };
  return update({ ...journey, checkIns: { ...journey.checkIns, [area]: entry } });
}
