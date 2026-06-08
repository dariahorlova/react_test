export type AuthProvider = 'password' | 'google.com' | 'apple.com';

export interface AuthUser {
  uid: string;
  email: string | null;
  emailVerified: boolean;
  displayName: string | null;
  photoURL: string | null;
  providers: AuthProvider[];
}
