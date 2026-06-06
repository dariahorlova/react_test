import auth from "@react-native-firebase/auth";
import { styled } from "nativewind";
import React, { useState } from "react";
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

const Settings = () => {
  const user = auth().currentUser;
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [deleting, setDeleting] = useState(false);

  const isEmailProvider = user?.providerData.some(
    (p) => p.providerId === "password",
  );
  const providerLabel = isEmailProvider
    ? "Email"
    : user?.providerData[0]?.providerId === "google.com"
      ? "Google"
      : user?.providerData[0]?.providerId === "apple.com"
        ? "Apple"
        : "Unknown";

  const initials = user?.email?.slice(0, 2).toUpperCase() ?? "?";

  function onLogout() {
    Alert.alert("Sign out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign out", style: "destructive", onPress: () => auth().signOut() },
    ]);
  }

  function onDeleteAccount() {
    if (isEmailProvider) {
      setPassword("");
      setPasswordError("");
      setDeleteModalVisible(true);
    } else {
      Alert.alert(
        "Delete Account",
        "This will permanently delete your account and all data. Are you sure?",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            style: "destructive",
            onPress: async () => {
              try {
                await user?.delete();
              } catch {
                Alert.alert(
                  "Re-authentication required",
                  "Please sign out and sign in again before deleting your account.",
                );
              }
            },
          },
        ],
      );
    }
  }

  async function onConfirmDelete() {
    if (!password) {
      setPasswordError("Password is required");
      return;
    }
    setDeleting(true);
    setPasswordError("");
    try {
      const credential = auth.EmailAuthProvider.credential(
        user!.email!,
        password,
      );
      await user!.reauthenticateWithCredential(credential);
      await user!.delete();
      setDeleteModalVisible(false);
    } catch (e: any) {
      if (
        e.code === "auth/wrong-password" ||
        e.code === "auth/invalid-credential"
      ) {
        setPasswordError("Incorrect password");
      } else {
        setPasswordError("Something went wrong. Try again.");
      }
    } finally {
      setDeleting(false);
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerClassName="p-5"
      >
        <Text className="settings-title">Settings</Text>

        <View className="auth-card mt-5">
          <View className="settings-user-row">
            <View className="settings-avatar">
              <Text className="settings-avatar-text">{initials}</Text>
            </View>
            <View className="flex-1">
              <Text className="settings-user-email">{user?.email}</Text>
              <View className="settings-provider-badge">
                <Text className="settings-provider-text">{providerLabel}</Text>
              </View>
            </View>
          </View>
        </View>

        <View className="mt-6 gap-3">
          <Pressable className="auth-secondary-button" onPress={onLogout}>
            <Text className="auth-secondary-button-text">Sign out</Text>
          </Pressable>

          <Pressable className="settings-delete-btn" onPress={onDeleteAccount}>
            <Text className="settings-delete-text">Delete Account</Text>
          </Pressable>
        </View>
      </ScrollView>

      <Modal
        visible={deleteModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <View className="modal-overlay">
          <View className="modal-container">
            <View className="modal-header">
              <Text className="modal-title">Delete Account</Text>
              <Pressable
                className="modal-close"
                onPress={() => setDeleteModalVisible(false)}
              >
                <Text className="modal-close-text">✕</Text>
              </Pressable>
            </View>

            <View className="modal-body">
              <Text className="auth-helper">
                Enter your password to permanently delete your account. This
                cannot be undone.
              </Text>

              <View className="auth-field">
                <Text className="auth-label">Password</Text>
                <TextInput
                  className={`auth-input ${passwordError && "auth-input-error"}`}
                  value={password}
                  onChangeText={(t) => {
                    setPassword(t);
                    setPasswordError("");
                  }}
                  placeholder="Enter your password"
                  placeholderTextColor="rgba(0,0,0,0.4)"
                  secureTextEntry
                  autoComplete="password"
                />
                {passwordError ? (
                  <Text className="auth-error">{passwordError}</Text>
                ) : null}
              </View>

              <Pressable
                className={`settings-delete-btn ${deleting && "opacity-50"}`}
                onPress={onConfirmDelete}
                disabled={deleting}
              >
                <Text className="settings-delete-text">
                  {deleting ? "Deleting..." : "Delete Account"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Settings;
