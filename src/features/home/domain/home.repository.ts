import type { Result } from '@/src/core/types/result';
import type { HomeData } from './home.models';

export interface IHomeRepository {
  getHomeData(): Promise<Result<HomeData>>;
}
