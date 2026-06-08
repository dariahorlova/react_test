import type { Result } from '@/src/core/types/result';
import type { AuthUser } from '@/src/features/auth/domain/auth.models';

export interface ISettingsRepository {
  getCurrentUser(): AuthUser | null;
  signOut(): Promise<Result<void>>;
  reauthWithGoogle(): Promise<Result<void>>;
  reauthWithApple(): Promise<Result<void>>;
  reauthWithEmail(email: string, password: string): Promise<Result<void>>;
  deleteCurrentUser(): Promise<Result<void>>;
}
