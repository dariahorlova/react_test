import React from "react";
import { Text, View } from "react-native";

import { useSubscriptions } from "../hooks/useSubscriptions";

const SubscriptionsScreen = () => {
  const { subscriptions } = useSubscriptions();

  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-foreground">
        Subscriptions ({subscriptions.length})
      </Text>
    </View>
  );
};

export default SubscriptionsScreen;
