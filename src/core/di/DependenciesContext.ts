import { createContext, useContext } from "react";
import type { IAuthRepository } from "@/src/features/auth/domain/auth.repository";
import type { ISettingsRepository } from "@/src/features/settings/domain/settings.repository";
import type { IHomeRepository } from "@/src/features/home/domain/home.repository";
import type { ISubscriptionRepository } from "@/src/features/subscriptions/domain/subscription.repository";

export interface IDependencies {
  authRepository: IAuthRepository;
  settingsRepository: ISettingsRepository;
  homeRepository: IHomeRepository;
  subscriptionRepository: ISubscriptionRepository;
}

export const DependenciesContext = createContext<IDependencies | null>(null);

export function useDependencies(): IDependencies {
  const ctx = useContext(DependenciesContext);
  if (!ctx) {
    throw new Error("useDependencies must be used within DependenciesProvider");
  }
  return ctx;
}
