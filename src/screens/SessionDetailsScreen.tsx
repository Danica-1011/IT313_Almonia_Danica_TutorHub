import React, { useLayoutEffect } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useSessions } from "@/hooks/useSessions";
import { SessionDetailsProps } from "@/navigation/types";
import PrimaryButton from "@/components/PrimaryButton";

export default function SessionDetailsScreen({
  route,
  navigation,
}: SessionDetailsProps) {
  const { sessions } = useSessions();
  const session = sessions.find((s) => s.id === route.params.sessionId);

  useLayoutEffect(() => {
    if (session) {
      navigation.setOptions({ title: session.subject });
    }
  }, [navigation, session]);

  if (!session) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Session not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={[styles.banner, { backgroundColor: session.color }]}>
        <Text style={styles.bannerLetter}>
          {session.subject.charAt(0).toUpperCase()}
        </Text>
      </View>

      <Text style={styles.subject}>{session.subject}</Text>
      <Text style={styles.meta}>
        {session.category} · {session.seats} seats
      </Text>
      <Text style={styles.description}>{session.description}</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Tutor</Text>
        <Text style={styles.infoValue}>{session.tutor}</Text>

        <Text style={styles.infoLabel}>When</Text>
        <Text style={styles.infoValue}>
          {session.day}, {session.start_time} – {session.end_time}
        </Text>

        <Text style={styles.infoLabel}>Where</Text>
        <Text style={styles.infoValue}>{session.room}</Text>
      </View>

      <PrimaryButton
        title="Book this session"
        onPress={() =>
          navigation.navigate("BookSession", { sessionId: session.id })
        }
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { padding: 18 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  notFound: { fontSize: 16, color: "#64748B" },
  banner: {
    height: 110,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  bannerLetter: { fontSize: 44, fontWeight: "bold", color: "#FFFFFF" },
  subject: { fontSize: 22, fontWeight: "bold", color: "#1E293B" },
  meta: { fontSize: 13, color: "#64748B", marginTop: 4, marginBottom: 12 },
  description: {
    fontSize: 15,
    color: "#334155",
    lineHeight: 22,
    marginBottom: 16,
  },
  infoBox: {
    backgroundColor: "#FEF9C3",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#FDE68A",
    marginBottom: 20,
  },
  infoLabel: { fontSize: 12, color: "#854D0E", marginTop: 6 },
  infoValue: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#1E293B",
    marginTop: 2,
  },
});