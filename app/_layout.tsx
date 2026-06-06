import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";
import { useFonts } from "expo-font";
import { SplashScreen, Stack, useRouter, useSegments } from "expo-router";
import { useEffect, useState } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    const subscriber = auth().onAuthStateChanged((user) => {
      console.log("onAuthStateChanged", user);
      setUser(user);
      if (checkingAuth) {
        setCheckingAuth(false);
      }
    });

    return subscriber;
  }, [checkingAuth]);

  useEffect(() => {
    if (checkingAuth) return;

    const isAuthRoute = segments[0] === "(auth)";
    if (isAuthRoute && user && user?.emailVerified === true) {
      router.replace("/");
    }

    if (!isAuthRoute && !user) {
      router.replace("/(auth)/sign-in");
    }
  }, [user, checkingAuth, router, segments]);

  const [fontsLoaded] = useFonts({
    "sans-bold": require("../assets/fonts/PlusJakartaSans-Bold.ttf"),
    "sans-extrabold": require("../assets/fonts/PlusJakartaSans-ExtraBold.ttf"),
    "sans-light": require("../assets/fonts/PlusJakartaSans-Light.ttf"),
    "sans-medium": require("../assets/fonts/PlusJakartaSans-Medium.ttf"),
    "sans-regular": require("../assets/fonts/PlusJakartaSans-Regular.ttf"),
    "sans-semibold": require("../assets/fonts/PlusJakartaSans-SemiBold.ttf"),
  });

  useEffect(() => {
    if (!fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}
