import React from "react";
import { Image, Text, View } from "react-native";

type Props = {
  photoURL: string | null;
  initials: string;
  large?: boolean;
};

const UserAvatar = ({ photoURL, initials, large }: Props) => {
  const containerClass = large ? "user-avatar user-avatar-lg" : "user-avatar";

  if (photoURL) {
    return (
      <Image
        source={{ uri: photoURL }}
        className={containerClass}
      />
    );
  }

  return (
    <View className={containerClass}>
      <Text className="user-avatar-text">{initials}</Text>
    </View>
  );
};

export default UserAvatar;
