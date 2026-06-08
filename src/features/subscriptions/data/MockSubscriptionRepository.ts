import { ok } from "@/src/core/types/result";
import type { Result } from "@/src/core/types/result";
import type { ISubscriptionRepository } from "../domain/subscription.repository";
import type { Subscription } from "../domain/subscription.models";
import { HOME_SUBSCRIPTIONS } from "@/constants/data";

export class MockSubscriptionRepository implements ISubscriptionRepository {
  async getAll(): Promise<Result<Subscription[]>> {
    return ok(HOME_SUBSCRIPTIONS as Subscription[]);
  }

  async getById(id: string): Promise<Result<Subscription | null>> {
    const sub = HOME_SUBSCRIPTIONS.find((s) => s.id === id) ?? null;
    return ok(sub as Subscription | null);
  }
}
