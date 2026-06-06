import React from "react";
import { Image, ImageSourcePropType, Pressable, Text } from "react-native";

type Props = {
  icon: ImageSourcePropType;
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

const SocialButton = ({ icon, label, onPress, disabled }: Props) => (
  <Pressable
    className={`auth-secondary-button flex-row justify-center gap-3 ${disabled && "opacity-50"}`}
    onPress={onPress}
    disabled={disabled}
  >
    <Image source={icon} className="size-5" />
    <Text className="auth-secondary-button-text">{label}</Text>
  </Pressable>
);

export default SocialButton;
