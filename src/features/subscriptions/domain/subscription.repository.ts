import type { Result } from '@/src/core/types/result';
import type { Subscription } from './subscription.models';

export interface ISubscriptionRepository {
  getAll(): Promise<Result<Subscription[]>>;
  getById(id: string): Promise<Result<Subscription | null>>;
}
