import {  Stack } from "expo-router";
import './globals.css';
import { useFonts } from 'expo-font';
import { useEffect } from "react";
import * as SplashScreen from 'expo-splash-screen';

export default function RootLayout() {

 const [fontsLoaded, error] = useFonts({
  "Quicksand-Bold": require('../assets/fonts/Quicksand-Bold.ttf'),
  "Quicksand-Medium": require('../assets/fonts/Quicksand-Medium.ttf'),
  "Quicksand-SemiBold": require('../assets/fonts/Quicksand-SemiBold.ttf'),
  "Quicksand-Light": require('../assets/fonts/Quicksand-Light.ttf'),
  "Quicksand-Regular": require('../assets/fonts/Quicksand-Regular.ttf'),
});

useEffect(() => {
  if (error) {
    console.error(error);
    return;
  }

  if (fontsLoaded) {
    const hideSplash = async () => {
      try {
        await SplashScreen.hideAsync();
      } catch (err) {
        console.error("Failed to hide splash screen:", err);
      }
    };
    hideSplash();
  }
}, [fontsLoaded, error]);

  return <Stack screenOptions={{ headerShown: false}}/>;
}
