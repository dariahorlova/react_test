import { styled } from "nativewind";
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

import { useVerifyEmail } from "../hooks/useVerifyEmail";

const SafeAreaView = styled(RNSafeAreaView);

const VerifyEmailScreen = () => {
  const { cooldown, resend, signOut } = useVerifyEmail();

  return (
    <SafeAreaView className="auth-safe-area">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="auth-screen"
      >
        <ScrollView
          className="auth-scroll"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="auth-content">
            <View className="auth-brand-block">
              <View className="auth-logo-wrap">
                <View className="auth-logo-mark">
                  <Text className="auth-logo-mark-text">R</Text>
                </View>
                <View>
                  <Text className="auth-wordmark">Recurrly</Text>
                  <Text className="auth-wordmark-sub">SUBSCRIPTIONS</Text>
                </View>
              </View>
              <Text className="auth-title">Verify your email</Text>
              <Text className="auth-subtitle">
                We sent a verification link to your email address. Check your
                inbox and tap the link to continue.
              </Text>
            </View>

            <View className="auth-card">
              <View className="auth-form">
                <Pressable
                  className={`auth-secondary-button ${cooldown > 0 && "opacity-50"}`}
                  onPress={resend}
                  disabled={cooldown > 0}
                >
                  <Text className="auth-secondary-button-text">
                    {cooldown > 0
                      ? `Resend in ${cooldown}s`
                      : "Resend verification email"}
                  </Text>
                </Pressable>
              </View>
            </View>

            <View className="auth-link-row">
              <Text className="auth-link-copy">Wrong account?</Text>
              <Pressable onPress={signOut}>
                <Text className="auth-link">Sign out</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default VerifyEmailScreen;
