import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { AppTabParamList } from "./types";
import SessionsScreen from "../screens/SessionsScreen";
import MyBookingsScreen from "../screens/MyBookingsScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator<AppTabParamList>();

export default function AppTabs() {
  const bookingCount = 0;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: "#1A1751" },
        headerTintColor: "#FFFFFF",
        tabBarStyle: {
          backgroundColor: "#FFFBEB",
          borderTopColor: "#FDE68A",
        },
        tabBarActiveTintColor: "#1A1751",
        tabBarInactiveTintColor: "#94A3B8",
        tabBarIcon: ({ color, size }) => {
          const icons: Record<
            keyof AppTabParamList,
            keyof typeof Ionicons.glyphMap
          > = {
            Sessions: "people",
            MyBookings: "bookmark",
            Profile: "person-circle",
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Sessions"
        component={SessionsScreen}
        options={{ title: "TutorHub", tabBarLabel: "Sessions" }}
      />
      <Tab.Screen
        name="MyBookings"
        component={MyBookingsScreen}
        options={{
          title: "My Bookings",
          tabBarLabel: "Bookings",
          tabBarBadge: bookingCount > 0 ? bookingCount : undefined,
        }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}