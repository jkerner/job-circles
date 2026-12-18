import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { palette } from '../../src/components/journey/Flow';

export default function JourneyLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: palette.background } }} />
    </>
  );
}
