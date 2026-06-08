import { useEffect, useState } from "react";
import { useDependencies } from "@/src/core/di/DependenciesContext";
import type { Subscription } from "../domain/subscription.models";

export function useSubscriptions() {
  const { subscriptionRepository } = useDependencies();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);

  useEffect(() => {
    subscriptionRepository.getAll().then((result) => {
      if (result.ok) setSubscriptions(result.value);
    });
  }, [subscriptionRepository]);

  return { subscriptions };
}
