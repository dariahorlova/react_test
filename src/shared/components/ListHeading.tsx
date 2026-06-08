import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type Props = {
  title: string;
};

const ListHeading = ({ title }: Props) => (
  <View className="list-head">
    <Text className="list-title">{title}</Text>
    <TouchableOpacity className="list-action">
      <Text className="list-action-text">View all</Text>
    </TouchableOpacity>
  </View>
);

export default ListHeading;
