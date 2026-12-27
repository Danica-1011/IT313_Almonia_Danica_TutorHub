import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/navigation/types";
import AppTabs from "@/navigation/AppTabs";
import SessionDetailsScreen from "@/screens/SessionDetailsScreen";
import BookSessionScreen from "@/screens/BookSessionScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#FEF08A" },
        headerTintColor: "#1E293B",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={AppTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SessionDetails"
        component={SessionDetailsScreen}
        options={{ title: "Session Details" }}
      />
      <Stack.Screen
        name="BookSession"
        component={BookSessionScreen}
        options={{
          presentation: "modal",
          title: "Book Session",
        }}
      />
    </Stack.Navigator>
  );
}