import type { Result } from '@/src/core/types/result';
import type { AuthUser } from './auth.models';

export interface IAuthRepository {
  signInWithEmail(email: string, password: string): Promise<Result<AuthUser>>;
  signUpWithEmail(email: string, password: string): Promise<Result<AuthUser>>;
  signInWithGoogle(): Promise<Result<AuthUser>>;
  signInWithApple(): Promise<Result<AuthUser>>;
  sendVerificationEmail(): Promise<Result<void>>;
  reloadUser(): Promise<Result<AuthUser>>;
  signOut(): Promise<Result<void>>;
  getCurrentUser(): AuthUser | null;
  onAuthStateChanged(callback: (user: AuthUser | null) => void): () => void;
}
