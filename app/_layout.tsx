import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import * as Font from 'expo-font';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  CormorantGaramond_400Regular_Italic,
} from '@expo-google-fonts/cormorant-garamond';

export default function RootLayout() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    Font.loadAsync({
      'CircularStd-Book': require('../assets/fonts/CircularStd-Book.otf'),
      'CircularStd-Medium': require('../assets/fonts/CircularStd-Medium.otf'),
      'CircularStd-Bold': require('../assets/fonts/CircularStd-Bold.otf'),
      'CircularStd-Black': require('../assets/fonts/CircularStd-Black.otf'),
      'SQMarket-Light': require('../assets/fonts/SQMarket-Light.otf'),
      'SQMarket-Bold': require('../assets/fonts/SQMarket-Bold.otf'),
      'CormorantGaramond-Italic': CormorantGaramond_400Regular_Italic,
    }).then(() => setFontsLoaded(true));
  }, []);

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: '#030303' }} />;
  }

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#030303' },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="assessment" />
        <Stack.Screen name="circles" />
        <Stack.Screen name="pathways" />
        <Stack.Screen
          name="office-hours"
          options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
        />
      </Stack>
    </>
  );
}
