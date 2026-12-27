import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TutorHub</Text>
      <ActivityIndicator size="large" color="#CA8A04" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  title: { fontSize: 28, fontWeight: "bold", color: "#1E293B", marginBottom: 14 },
});