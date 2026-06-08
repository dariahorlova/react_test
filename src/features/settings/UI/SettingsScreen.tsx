import { styled } from "nativewind";
import React from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

import UserAvatar from "@/src/shared/components/UserAvatar";
import { useSettings } from "../hooks/useSettings";

const SafeAreaView = styled(RNSafeAreaView);

const SettingsScreen = () => {
  const {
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
  } = useSettings();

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
            <UserAvatar photoURL={photoURL} initials={initials} />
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

          <Pressable
            className={`settings-delete-btn ${deleting && "opacity-50"}`}
            onPress={onDeleteAccount}
            disabled={deleting}
          >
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

export default SettingsScreen;
