import auth from "@react-native-firebase/auth";
import {
  GoogleSignin,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import * as AppleAuthentication from "expo-apple-authentication";

import { fail, ok } from "@/src/core/types/result";
import type { Result } from "@/src/core/types/result";
import type { AuthUser, AuthProvider } from "@/src/features/auth/domain/auth.models";
import type { ISettingsRepository } from "../domain/settings.repository";

export class FirebaseSettingsRepository implements ISettingsRepository {
  getCurrentUser(): AuthUser | null {
    const user = auth().currentUser;
    if (!user) return null;
    return {
      uid: user.uid,
      email: user.email,
      emailVerified: user.emailVerified,
      displayName: user.displayName,
      photoURL: user.photoURL,
      providers: user.providerData.map((p) => p.providerId as AuthProvider),
    };
  }

  async signOut(): Promise<Result<void>> {
    try {
      const user = this.getCurrentUser();
      if (user?.providers.includes("google.com")) {
        try {
          await GoogleSignin.signOut();
        } catch {}
      }
      await auth().signOut();
      return ok(undefined);
    } catch (e: any) {
      return fail(e.message ?? "Sign out failed");
    }
  }

  async reauthWithGoogle(): Promise<Result<void>> {
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      if (!isSuccessResponse(response)) return fail("Google sign-in failed");
      const credential = auth.GoogleAuthProvider.credential(
        response.data.idToken,
      );
      await auth().currentUser!.reauthenticateWithCredential(credential);
      try {
        await GoogleSignin.revokeAccess();
      } catch {}
      return ok(undefined);
    } catch (e: any) {
      if (isErrorWithCode(e) && e.code === statusCodes.SIGN_IN_CANCELLED) {
        return fail("cancelled");
      }
      return fail(e.message ?? "Reauth failed");
    }
  }

  async reauthWithApple(): Promise<Result<void>> {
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
      await auth().currentUser!.reauthenticateWithCredential(credential);
      return ok(undefined);
    } catch (e: any) {
      if (e.code === "ERR_REQUEST_CANCELED") return fail("cancelled");
      return fail(e.message ?? "Reauth failed");
    }
  }

  async reauthWithEmail(
    email: string,
    password: string,
  ): Promise<Result<void>> {
    try {
      const credential = auth.EmailAuthProvider.credential(email, password);
      await auth().currentUser!.reauthenticateWithCredential(credential);
      return ok(undefined);
    } catch (e: any) {
      if (
        e.code === "auth/wrong-password" ||
        e.code === "auth/invalid-credential"
      ) {
        return fail("Incorrect password");
      }
      return fail(e.message ?? "Reauth failed");
    }
  }

  async deleteCurrentUser(): Promise<Result<void>> {
    try {
      await auth().currentUser!.delete();
      return ok(undefined);
    } catch (e: any) {
      return fail(e.message ?? "Delete failed");
    }
  }
}
