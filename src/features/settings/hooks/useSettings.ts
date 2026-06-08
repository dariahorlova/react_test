import { useState } from "react";
import { Alert } from "react-native";
import { useDependencies } from "@/src/core/di/DependenciesContext";

export function useSettings() {
  const { settingsRepository } = useDependencies();
  const user = settingsRepository.getCurrentUser();

  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [deleting, setDeleting] = useState(false);

  const isEmailProvider = user?.providers.includes("password") ?? false;
  const isGoogleProvider = user?.providers.includes("google.com") ?? false;
  const isAppleProvider = user?.providers.includes("apple.com") ?? false;

  const providerLabel = isEmailProvider
    ? "Email"
    : isGoogleProvider
      ? "Google"
      : isAppleProvider
        ? "Apple"
        : "Unknown";

  const initials = user?.email?.slice(0, 2).toUpperCase() ?? "?";
  const photoURL = user?.photoURL ?? null;

  function onLogout() {
    Alert.alert("Sign out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign out",
        style: "destructive",
        onPress: async () => {
          await settingsRepository.signOut();
        },
      },
    ]);
  }

  function onDeleteAccount() {
    if (isEmailProvider) {
      setPassword("");
      setPasswordError("");
      setDeleteModalVisible(true);
      return;
    }
    Alert.alert(
      "Delete Account",
      "This will permanently delete your account and all data. You will be asked to re-authenticate. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: reauthAndDelete },
      ],
    );
  }

  async function reauthAndDelete() {
    setDeleting(true);
    try {
      let reauthResult;
      if (isGoogleProvider) {
        reauthResult = await settingsRepository.reauthWithGoogle();
      } else if (isAppleProvider) {
        reauthResult = await settingsRepository.reauthWithApple();
      } else {
        return;
      }

      if (!reauthResult.ok) {
        if (reauthResult.error === "cancelled") return;
        Alert.alert("Error", reauthResult.error);
        return;
      }

      const deleteResult = await settingsRepository.deleteCurrentUser();
      if (!deleteResult.ok) {
        Alert.alert("Error", deleteResult.error ?? "Something went wrong. Try again.");
      }
    } finally {
      setDeleting(false);
    }
  }

  async function onConfirmDelete() {
    if (!password) {
      setPasswordError("Password is required");
      return;
    }
    setDeleting(true);
    setPasswordError("");

    const reauthResult = await settingsRepository.reauthWithEmail(
      user!.email!,
      password,
    );
    if (!reauthResult.ok) {
      setPasswordError(reauthResult.error);
      setDeleting(false);
      return;
    }

    const deleteResult = await settingsRepository.deleteCurrentUser();
    if (!deleteResult.ok) {
      setPasswordError(deleteResult.error ?? "Something went wrong. Try again.");
      setDeleting(false);
      return;
    }

    setDeleteModalVisible(false);
    setDeleting(false);
  }

  return {
    user,
    providerLabel,
    initials,
    photoURL,
    deleteModalVisible,
    setDeleteModalVisible,
    password,
    setPassword,
    passwordError,
    setPasswordError,
    deleting,
    onLogout,
    onDeleteAccount,
    onConfirmDelete,
  };
}
