import { Link, useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const SubscrioptionDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text>SubscrioptionDetails: {id}</Text>

      <Link href="/">Back</Link>
    </View>
  );
};

export default SubscrioptionDetails;
