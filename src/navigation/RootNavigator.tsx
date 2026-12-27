import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "./types";
import { starterSessions } from "../data/sessions";
import AppTabs from "./AppTabs";
import SessionDetailsScreen from "../screens/SessionDetailsScreen";
import BookSessionScreen from "../screens/BookSessionScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#1A1751" },
        headerTintColor: "#FFFFFF",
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
        options={({ route }) => {
          const found = starterSessions.find(
            (s) => s.id === route.params.sessionId
          );
          return { title: found ? found.subject : "Session Details" };
        }}
      />
      <Stack.Screen
        name="BookSession"
        component={BookSessionScreen}
        options={({ route }) => {
          const found = starterSessions.find(
            (s) => s.id === route.params.sessionId
          );
          return {
            presentation: "modal",
            title: found ? `Book ${found.subject}` : "Book Session",
          };
        }}
      />
    </Stack.Navigator>
  );
}