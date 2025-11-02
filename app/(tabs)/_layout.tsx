// External modules and React-related imports
import {
  createNativeBottomTabNavigator,
  NativeBottomTabNavigationEventMap,
  NativeBottomTabNavigationOptions,
} from "@bottom-tabs/react-navigation";
import { ParamListBase, TabNavigationState } from "@react-navigation/native";
import { Redirect, withLayoutContext } from "expo-router";
import React from "react";
import { useIntl } from "react-intl";

// Application utilities and constants
import { Colors } from "@/constants/theme";
import { useAuth } from "@/hooks/useAuth";

const BottomTabNavigator = createNativeBottomTabNavigator().Navigator;

const Tabs = withLayoutContext<
  NativeBottomTabNavigationOptions,
  typeof BottomTabNavigator,
  TabNavigationState<ParamListBase>,
  NativeBottomTabNavigationEventMap
>(BottomTabNavigator);

export default function TabLayout() {
  const intl = useIntl();
  const { session, loading } = useAuth();

  if (loading) {
    return null;
  }

  if (!session) {
    return <Redirect href="/(auth)/start" />;
  }

  return (
    <Tabs
    screenOptions={{
      tabBarActiveTintColor: Colors.light.secondary,
    }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: intl.formatMessage({ id: "tabs.home" }),
          tabBarIcon: () => ({ sfSymbol: "house" }),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: intl.formatMessage({ id: "tabs.explore" }),
          tabBarIcon: () => ({ sfSymbol: "magnifyingglass" }),
        }}
      />
      <Tabs.Screen
        name="inbox"
        options={{
          title: intl.formatMessage({ id: "tabs.inbox" }),
          tabBarIcon: () => ({ sfSymbol: "message" }),
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: intl.formatMessage({ id: "tabs.account" }),
          tabBarIcon: () => ({ sfSymbol: "person" }),
        }}
      />
    </Tabs>
  );
}
