import auth from "@react-native-firebase/auth";
import { styled } from "nativewind";
import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

const RESEND_COOLDOWN = 30;

const VerifyEmail = () => {
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function onResend() {
    try {
      await auth().currentUser?.sendEmailVerification();
    } catch {
      // ignore — firebase throttles resend requests automatically
    }
    setCooldown(RESEND_COOLDOWN);
  }

  async function onSignOut() {
    await auth().signOut();
  }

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
                  onPress={onResend}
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
              <Pressable onPress={onSignOut}>
                <Text className="auth-link">Sign out</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default VerifyEmail;
