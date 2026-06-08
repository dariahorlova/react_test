import { Link } from "expo-router";
import { styled } from "nativewind";
import React, { useEffect } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

import { icons } from "@/src/core/constants/icons";
import SocialButton from "@/src/shared/components/SocialButton";
import { useSignIn } from "../hooks/useSignIn";

const SafeAreaView = styled(RNSafeAreaView);

const SignInScreen = () => {
  const {
    email,
    setEmail,
    password,
    setPassword,
    status,
    error,
    emailTouched,
    setEmailTouched,
    passwordTouched,
    setPasswordTouched,
    emailValid,
    passwordValid,
    formValid,
    signIn,
    signInWithGoogle,
    signInWithApple,
  } = useSignIn();

  useEffect(() => {
    if (error) Alert.alert("Error", error);
  }, [error]);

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
              <Text className="auth-title">Welcome back</Text>
              <Text className="auth-subtitle">
                Sign in to continue managing your subscriptions
              </Text>
            </View>

            <View className="auth-card">
              <View className="auth-form">
                <View className="auth-field">
                  <Text className="auth-label">Email Address</Text>
                  <TextInput
                    className={`auth-input ${emailTouched && !emailValid && "auth-input-error"}`}
                    autoCapitalize="none"
                    value={email}
                    placeholder="name@example.com"
                    placeholderTextColor="rgba(0, 0, 0, 0.4)"
                    onChangeText={setEmail}
                    onBlur={() => setEmailTouched(true)}
                    keyboardType="email-address"
                    autoComplete="email"
                  />
                  {emailTouched && !emailValid && (
                    <Text className="auth-error">
                      Please enter a valid email address
                    </Text>
                  )}
                </View>

                <View className="auth-field">
                  <Text className="auth-label">Password</Text>
                  <TextInput
                    className={`auth-input ${passwordTouched && !passwordValid && "auth-input-error"}`}
                    value={password}
                    placeholder="Enter your password"
                    placeholderTextColor="rgba(0, 0, 0, 0.4)"
                    secureTextEntry
                    onChangeText={setPassword}
                    onBlur={() => setPasswordTouched(true)}
                    autoComplete="password"
                  />
                  {passwordTouched && !passwordValid && (
                    <Text className="auth-error">Password is required</Text>
                  )}
                </View>

                <Pressable
                  className={`auth-button ${(!formValid || status === "loading") && "auth-button-disabled"}`}
                  onPress={signIn}
                  disabled={!formValid || status === "loading"}
                >
                  <Text className="auth-button-text">
                    {status === "loading" ? "Signing In..." : "Sign In"}
                  </Text>
                </Pressable>

                <View className="auth-divider-row">
                  <View className="auth-divider-line" />
                  <Text className="auth-divider-text">or use</Text>
                  <View className="auth-divider-line" />
                </View>

                <SocialButton
                  icon={icons.google}
                  label="Continue with Google"
                  onPress={signInWithGoogle}
                  disabled={status === "loading"}
                />
                <SocialButton
                  icon={icons.apple}
                  label="Continue with Apple"
                  onPress={signInWithApple}
                  disabled={status === "loading"}
                />
              </View>
            </View>

            <View className="auth-link-row">
              <Text className="auth-link-copy">Don`t have an account?</Text>
              <Link href="/(auth)/sign-up" asChild>
                <Pressable>
                  <Text className="auth-link">Create Account</Text>
                </Pressable>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignInScreen;
