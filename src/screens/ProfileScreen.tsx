import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.photoCircle}>
        <Text style={styles.photoText}>No photo</Text>
      </View>
      <Text style={styles.title}>Student Profile</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFDF2",
    padding: 20,
  },
  photoCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#FEF9C3",
    borderWidth: 2,
    borderColor: "#FACC15",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  photoText: { color: "#854D0E", fontSize: 13, fontWeight: "600" },
  title: { fontSize: 18, fontWeight: "bold", color: "#1A1751" },
});