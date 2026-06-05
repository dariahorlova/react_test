import "@/global.css";
import { FlatList, Image, ScrollView, Text, View } from "react-native";

import ListHeading from "@/components/ListHeading";
import SubscriptionCard from "@/components/SubscriptionCard";
import UpcomingSubscriptionCard from "@/components/UpcomingSubscriptionCard";
import {
  HOME_BALANCE,
  HOME_SUBSCRIPTIONS,
  HOME_USER,
  UPCOMING_SUBSCRIPTIONS,
} from "@/constants/data";
import images from "@/constants/images";
import { formatCurrency } from "@/lib/utils";
import dayjs from "dayjs";
import { Link } from "expo-router";
import { styled } from "nativewind";
import { useState } from "react";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
  const [expandedSubscriptionId, setExpandedSubscriptionId] = useState<
    string | null
  >(null);

  return (
    <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
      <SafeAreaView className="flex-1  bg-background p-5">
        <View className="home-header">
          <View className="home-user">
            <Image source={images.avatar} className="home-avatar" />
            <Text className="home-user-name">{HOME_USER.name}</Text>
          </View>

          {/* <Image source={icons.add} className="home-add-icon" /> */}
          <Link href="/(auth)/sign-in">Tap</Link>
        </View>

        <View className="home-balance-card">
          <Text className="home-balance-label">Balance</Text>

          <View className="home-balance-row">
            <Text className="home-balance-amount">
              {formatCurrency(HOME_BALANCE.amount)}
            </Text>
            <Text className="home-balance-date">
              {dayjs(HOME_BALANCE.nextRenewalDate).format("MM/DD")}
            </Text>
          </View>
        </View>

        <View>
          <ListHeading title="Upcoming" />
          <FlatList
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            data={UPCOMING_SUBSCRIPTIONS}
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
            data={HOME_SUBSCRIPTIONS}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <SubscriptionCard
                data={item}
                expanded={expandedSubscriptionId === item.id}
                onPress={() =>
                  setExpandedSubscriptionId((currentId) =>
                    currentId === item.id ? null : item.id,
                  )
                }
              />
            )}
            ListEmptyComponent={
              <Text className="home-empty-state">
                No upcoming renewals yet.
              </Text>
            }
            extraData={expandedSubscriptionId}
            ItemSeparatorComponent={() => <View className="h-4"></View>}
            contentContainerClassName="pb-20"
          />
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}
