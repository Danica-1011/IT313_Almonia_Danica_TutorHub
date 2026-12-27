import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuth } from "@/context/AuthContext";
import { RootStackParamList } from "@/navigation/types";
import SplashScreen from "@/screens/SplashScreen";
import AuthStack from "@/navigation/AuthStack";
import AppTabs from "@/navigation/AppTabs";
import SessionDetailsScreen from "@/screens/SessionDetailsScreen";
import BookSessionScreen from "@/screens/BookSessionScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { session, loading } = useAuth();

  if (loading) {
    return <SplashScreen />;
  }

  if (!session) {
    return <AuthStack />;
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#FEF08A" },
        headerTintColor: "#1E293B",
        headerTitleStyle: { fontWeight: "bold" },
        contentStyle: { backgroundColor: "#FFFFFF" },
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