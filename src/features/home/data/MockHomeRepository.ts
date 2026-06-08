import {
    HOME_BALANCE,
    HOME_SUBSCRIPTIONS,
    HOME_USER,
    UPCOMING_SUBSCRIPTIONS,
} from "@/src/core/constants/data";
import type { Result } from "@/src/core/types/result";
import { ok } from "@/src/core/types/result";
import type { HomeData } from "../domain/home.models";
import type { IHomeRepository } from "../domain/home.repository";

export class MockHomeRepository implements IHomeRepository {
  async getHomeData(): Promise<Result<HomeData>> {
    return ok({
      user: HOME_USER,
      balance: HOME_BALANCE,
      upcomingSubscriptions:
        UPCOMING_SUBSCRIPTIONS as HomeData["upcomingSubscriptions"],
      subscriptions: HOME_SUBSCRIPTIONS as HomeData["subscriptions"],
    });
  }
}
