import { formatCurrency } from "@/src/shared/utils/formatters";
import React from "react";
import { Image, Text, View } from "react-native";

import type { UpcomingSubscription } from "../domain/subscription.models";

type Props = {
  data: UpcomingSubscription;
};

const UpcomingSubscriptionCard = ({
  data: { name, price, daysLeft, icon, currency },
}: Props) => (
  <View className="upcoming-card">
    <View className="upcoming-row">
      <Image source={icon} className="upcoming-icon" />
      <View className="upcoming-price">
        <Text className="upcoming-price">{formatCurrency(price, currency)}</Text>
        <Text className="upcoming-meta" numberOfLines={1}>
          {daysLeft > 1 ? `${daysLeft} days left` : "Last day"}
        </Text>
      </View>
    </View>

    <Text className="upcoming-name" numberOfLines={1}>
      {name}
    </Text>
  </View>
);

export default UpcomingSubscriptionCard;
