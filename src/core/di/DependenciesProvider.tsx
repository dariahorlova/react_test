import React, { useMemo } from "react";
import { GoogleSignin } from "@react-native-google-signin/google-signin";

import { DependenciesContext, type IDependencies } from "./DependenciesContext";
import { FirebaseAuthRepository } from "@/src/features/auth/data/FirebaseAuthRepository";
import { FirebaseSettingsRepository } from "@/src/features/settings/data/FirebaseSettingsRepository";
import { MockHomeRepository } from "@/src/features/home/data/MockHomeRepository";
import { MockSubscriptionRepository } from "@/src/features/subscriptions/data/MockSubscriptionRepository";
import googleServices from "@/google-services.json";

const webClientId = (
  googleServices.client[0].oauth_client as { client_type: number; client_id: string }[]
).find((c) => c.client_type === 3)?.client_id;

GoogleSignin.configure({ webClientId });

export function DependenciesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const deps = useMemo<IDependencies>(
    () => ({
      authRepository: new FirebaseAuthRepository(),
      settingsRepository: new FirebaseSettingsRepository(),
      homeRepository: new MockHomeRepository(),
      subscriptionRepository: new MockSubscriptionRepository(),
    }),
    [],
  );

  return (
    <DependenciesContext.Provider value={deps}>
      {children}
    </DependenciesContext.Provider>
  );
}
