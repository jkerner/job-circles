import { Stack } from 'expo-router';

export default function PathwaysLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#030303' },
        animation: 'slide_from_right',
      }}
    />
  );
}
