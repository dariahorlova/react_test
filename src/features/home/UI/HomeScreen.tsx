import dayjs from "dayjs";
import { styled } from "nativewind";
import React from "react";
import { FlatList, Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

import { icons } from "@/src/core/constants/icons";
import SubscriptionCard from "@/src/features/subscriptions/UI/SubscriptionCard";
import UpcomingSubscriptionCard from "@/src/features/subscriptions/UI/UpcomingSubscriptionCard";
import ListHeading from "@/src/shared/components/ListHeading";
import UserAvatar from "@/src/shared/components/UserAvatar";
import { formatCurrency } from "@/src/shared/utils/formatters";
import { useHome } from "../hooks/useHome";

const SafeAreaView = styled(RNSafeAreaView);

const HomeScreen = () => {
  const { data, expandedId, toggleExpanded, displayName, initials, photoURL } =
    useHome();

  if (!data) return null;

  return (
    <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
      <SafeAreaView className="flex-1 bg-background p-5">
        <View className="home-header">
          <View className="home-user">
            <UserAvatar photoURL={photoURL} initials={initials} large />
            <Text className="home-user-name">{displayName}</Text>
          </View>
          <Image source={icons.add} className="home-add-icon" />
        </View>

        <View className="home-balance-card">
          <Text className="home-balance-label">Balance</Text>
          <View className="home-balance-row">
            <Text className="home-balance-amount">
              {formatCurrency(data.balance.amount)}
            </Text>
            <Text className="home-balance-date">
              {dayjs(data.balance.nextRenewalDate).format("MM/DD")}
            </Text>
          </View>
        </View>

        <View>
          <ListHeading title="Upcoming" />
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={data.upcomingSubscriptions}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <UpcomingSubscriptionCard data={item} />}
            ListEmptyComponent={
              <Text className="home-empty-state">
                No upcoming renewals yet.
              </Text>
            }
          />
        </View>

        <View>
          <ListHeading title="All Subscriptions" />
          <FlatList
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
            data={data.subscriptions}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <SubscriptionCard
                data={item}
                expanded={expandedId === item.id}
                onPress={() => toggleExpanded(item.id)}
              />
            )}
            ListEmptyComponent={
              <Text className="home-empty-state">No subscriptions yet.</Text>
            }
            extraData={expandedId}
            ItemSeparatorComponent={() => <View className="h-4" />}
            contentContainerClassName="pb-20"
          />
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};

export default HomeScreen;
