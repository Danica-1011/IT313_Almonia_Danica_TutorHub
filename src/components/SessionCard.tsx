import React from "react";
import { View, Text, Pressable, Platform, StyleSheet } from "react-native";
import { TutorSession } from "@/types/tutoring";

export type SessionCardProps = {
  session: TutorSession;
  booked: boolean;
  checkedIn?: boolean;
  conflict?: boolean;
  onPress: (sessionId: number) => void;
};

function SessionCardComponent({
  session,
  booked,
  checkedIn = false,
  conflict = false,
  onPress,
}: SessionCardProps) {
  const initial = session.subject.charAt(0).toUpperCase();

  return (
    <Pressable
      onPress={() => onPress(session.id)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={[styles.avatar, { backgroundColor: session.color }]}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.subject} numberOfLines={1}>
            {session.subject}
          </Text>
          {checkedIn ? (
            <View style={styles.checkedBadge}>
              <Text style={styles.checkedBadgeText}>Checked in</Text>
            </View>
          ) : booked ? (
            <View style={styles.bookedBadge}>
              <Text style={styles.bookedBadgeText}>Booked</Text>
            </View>
          ) : conflict ? (
            <View style={styles.conflictBadge}>
              <Text style={styles.conflictBadgeText}>Conflict</Text>
            </View>
          ) : null}
        </View>

        <Text style={styles.meta}>
          {session.category} · {session.day} {session.start_time}–
          {session.end_time}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {session.description}
        </Text>
      </View>
    </Pressable>
  );
}

const SessionCard = React.memo(SessionCardComponent);
export default SessionCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    ...Platform.select({
      ios: {
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  cardPressed: { backgroundColor: "#FEF9C3" },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarText: { color: "#FFFFFF", fontSize: 18, fontWeight: "bold" },
  body: { flex: 1 },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  subject: { flex: 1, fontSize: 16, fontWeight: "bold", color: "#1E293B" },
  bookedBadge: {
    backgroundColor: "#FEF08A",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#FACC15",
  },
  bookedBadgeText: { fontSize: 11, fontWeight: "bold", color: "#713F12" },
  checkedBadge: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  checkedBadgeText: { fontSize: 11, fontWeight: "bold", color: "#166534" },
  conflictBadge: {
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  conflictBadgeText: { fontSize: 11, fontWeight: "bold", color: "#B91C1C" },
  meta: { fontSize: 12, color: "#64748B", marginTop: 3, marginBottom: 5 },
  description: { fontSize: 13, color: "#334155", lineHeight: 18 },
});