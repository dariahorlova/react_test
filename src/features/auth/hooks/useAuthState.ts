import { useEffect, useState } from "react";
import { useRouter, useSegments } from "expo-router";

import { useDependencies } from "@/src/core/di/DependenciesContext";
import type { AuthUser } from "../domain/auth.models";

export function useAuthState() {
  const { authRepository } = useDependencies();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    const unsubscribe = authRepository.onAuthStateChanged((u) => {
      setUser(u);
      setCheckingAuth(false);
    });
    return unsubscribe;
  }, [authRepository]);

  useEffect(() => {
    if (!user || user.emailVerified) return;
    const interval = setInterval(async () => {
      const result = await authRepository.reloadUser();
      if (result.ok && result.value.emailVerified) {
        setUser(result.value);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [user, authRepository]);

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

  return { user, checkingAuth };
}
