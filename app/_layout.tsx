import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { useFonts } from "expo-font";
import { SplashScreen, Stack, useRouter, useSegments } from "expo-router";
import { useEffect, useState } from "react";

import googleServices from "../google-services.json";

SplashScreen.preventAutoHideAsync();

const webClientId = (googleServices.client[0].oauth_client as any[]).find(
  (c) => c.client_type === 3,
)?.client_id;

GoogleSignin.configure({ webClientId });

export default function RootLayout() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    const subscriber = auth().onAuthStateChanged((user) => {
      setUser(user);
      if (checkingAuth) setCheckingAuth(false);
    });
    return subscriber;
  }, [checkingAuth]);

  useEffect(() => {
    if (!user || user.emailVerified) return;
    const interval = setInterval(async () => {
      await auth().currentUser?.reload();
      const current = auth().currentUser;
      if (current?.emailVerified) setUser(current);
    }, 3000);
    return () => clearInterval(interval);
  }, [user]);

  useEffect(() => {
    if (checkingAuth) return;

    const isAuthRoute = segments[0] === "(auth)";
    const isVerifyEmailRoute = segments[1] === "verify-email";

    if (isAuthRoute && user?.emailVerified) {
      router.replace("/");
      return;
    }

    if (user && !user.emailVerified && !isVerifyEmailRoute) {
      router.replace("/(auth)/verify-email");
      return;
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
