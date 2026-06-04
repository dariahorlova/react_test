import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const SignIn = () => {
  return (
    <View>
      <Text>SignIn page</Text>

      <Link href="/(auth)/sign-up">Create account</Link>
    </View>
  );
};

export default SignIn;
