import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";
import {
  GoogleSignin,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import * as AppleAuthentication from "expo-apple-authentication";

import type { Result } from "@/src/core/types/result";
import { fail, ok } from "@/src/core/types/result";
import type { AuthProvider, AuthUser } from "../domain/auth.models";
import type { IAuthRepository } from "../domain/auth.repository";

function mapUser(user: FirebaseAuthTypes.User): AuthUser {
  return {
    uid: user.uid,
    email: user.email,
    emailVerified: user.emailVerified,
    displayName: user.displayName,
    photoURL: user.photoURL,
    providers: user.providerData.map((p) => p.providerId as AuthProvider),
  };
}

export class FirebaseAuthRepository implements IAuthRepository {
  async signInWithEmail(
    email: string,
    password: string,
  ): Promise<Result<AuthUser>> {
    try {
      const { user } = await auth().signInWithEmailAndPassword(email, password);
      return ok(mapUser(user));
    } catch (e: any) {
      return fail(e.message ?? "Sign in failed");
    }
  }

  async signUpWithEmail(
    email: string,
    password: string,
  ): Promise<Result<AuthUser>> {
    try {
      const { user } = await auth().createUserWithEmailAndPassword(
        email,
        password,
      );
      await user.sendEmailVerification();
      return ok(mapUser(user));
    } catch (e: any) {
      return fail(e.message ?? "Sign up failed");
    }
  }

  async signInWithGoogle(): Promise<Result<AuthUser>> {
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      if (!isSuccessResponse(response)) return fail("Google sign-in failed");
      const credential = auth.GoogleAuthProvider.credential(
        response.data.idToken,
      );
      const { user } = await auth().signInWithCredential(credential);
      return ok(mapUser(user));
    } catch (e: any) {
      if (isErrorWithCode(e) && e.code === statusCodes.SIGN_IN_CANCELLED) {
        return fail("cancelled");
      }
      return fail(e.message ?? "Google sign-in failed");
    }
  }

  async signInWithApple(): Promise<Result<AuthUser>> {
    try {
      const appleCredential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      const credential = auth.AppleAuthProvider.credential(
        appleCredential.identityToken!,
      );
      const { user } = await auth().signInWithCredential(credential);
      return ok(mapUser(user));
    } catch (e: any) {
      if (e.code === "ERR_REQUEST_CANCELED") return fail("cancelled");
      return fail(e.message ?? "Apple sign-in failed");
    }
  }

  async sendVerificationEmail(): Promise<Result<void>> {
    try {
      await auth().currentUser?.sendEmailVerification();
    } catch {
      // Firebase throttles resend automatically — silently ignore
    }
    return ok(undefined);
  }

  async reloadUser(): Promise<Result<AuthUser>> {
    try {
      await auth().currentUser?.reload();
      const user = auth().currentUser;
      if (!user) return fail("No user");
      return ok(mapUser(user));
    } catch (e: any) {
      return fail(e.message ?? "Reload failed");
    }
  }

  async signOut(): Promise<Result<void>> {
    try {
      await auth().signOut();
      return ok(undefined);
    } catch (e: any) {
      return fail(e.message ?? "Sign out failed");
    }
  }

  getCurrentUser(): AuthUser | null {
    const user = auth().currentUser;
    return user ? mapUser(user) : null;
  }

  onAuthStateChanged(callback: (user: AuthUser | null) => void): () => void {
    return auth().onAuthStateChanged((user) => {
      callback(user ? mapUser(user) : null);
    });
  }
}
