import { GoogleSansFlex_400Regular } from '@expo-google-fonts/google-sans-flex/400Regular';
import { GoogleSansFlex_500Medium } from '@expo-google-fonts/google-sans-flex/500Medium';
import { GoogleSansFlex_600SemiBold } from '@expo-google-fonts/google-sans-flex/600SemiBold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { journeyFonts, palette } from '../../src/theme/journey';

export default function JourneyLayout() {
  const [fontsLoaded, fontError] = useFonts({
    [journeyFonts.regular]: GoogleSansFlex_400Regular,
    [journeyFonts.medium]: GoogleSansFlex_500Medium,
    [journeyFonts.semibold]: GoogleSansFlex_600SemiBold,
  });

  if (!fontsLoaded && !fontError) {
    return <View style={{ flex: 1, backgroundColor: palette.background }} />;
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: palette.background } }} />
    </>
  );
}
