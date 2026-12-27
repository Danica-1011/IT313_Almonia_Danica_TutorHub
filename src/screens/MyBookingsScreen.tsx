import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function MyBookingScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.empty}>No bookings yet.</Text>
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
    empty: { fontSize: 15, color: "64748B" },
});
