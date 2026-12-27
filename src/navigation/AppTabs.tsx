import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { AppTabParamList } from "@/navigation/types";
import { useBookings } from "@/hooks/useBookings";
import SessionsScreen from "@/screens/SessionsScreen";
import MyBookingsScreen from "@/screens/MyBookingsScreen";
import ProfileScreen from "@/screens/ProfileScreen";

const Tab = createBottomTabNavigator<AppTabParamList>();

export default function AppTabs() {
  const { data: bookings = [] } = useBookings();
  const bookingCount = bookings.length;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: "#FEF08A" },
        headerTintColor: "#1E293B",
        headerTitleStyle: { fontWeight: "bold" },
        sceneStyle: { backgroundColor: "#FFFFFF" },
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopColor: "#FEF08A",
          borderTopWidth: 2,
        },
        tabBarActiveTintColor: "#A16207",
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