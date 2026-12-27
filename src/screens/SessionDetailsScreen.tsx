import React, { useState, useLayoutEffect } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  Alert,
  StyleSheet,
} from "react-native";
import { useSessions } from "@/hooks/useSessions";
import {
  useBookings,
  useCancelBooking,
  useCheckInBooking,
} from "@/hooks/useBookings";
import {
  getCurrentPosition,
  scheduleSessionReminder,
  cancelSessionReminder,
} from "@/services/device";
import { distanceM } from "@/utils/distance";
import { SessionDetailsProps } from "@/navigation/types";
import PrimaryButton from "@/components/PrimaryButton";

export default function SessionDetailsScreen({
  route,
  navigation,
}: SessionDetailsProps) {
  const { data: sessions = [] } = useSessions();
  const { data: bookings = [] } = useBookings();
  const cancelMutation = useCancelBooking();
  const checkInMutation = useCheckInBooking();

  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [reminderId, setReminderId] = useState<string | null>(null);

  const session = sessions.find((s) => s.id === route.params.sessionId);
  const booking = bookings.find((b) => b.session_id === route.params.sessionId);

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

  const handleCheckIn = async () => {
    if (!booking) return;
    const pos = await getCurrentPosition();
    if (!pos.granted) {
      setStatusNote(
        "Location permission refused. Allow location access to check in."
      );
      return;
    }

    const meters = distanceM(pos.lat, pos.lng, session.lat, session.lng);
    if (meters > 200) {
      setStatusNote(`You are ${meters} m away. Move closer to check in.`);
      return;
    }

    try {
      await checkInMutation.mutateAsync(booking.id);
      setStatusNote(`Checked in! (${meters} m from room)`);
    } catch (err) {
      setStatusNote(err instanceof Error ? err.message : "Check-in failed.");
    }
  };

  const handleToggleReminder = async () => {
    if (reminderId) {
      await cancelSessionReminder(reminderId);
      setReminderId(null);
      setStatusNote("Reminder cancelled.");
      return;
    }

    const res = await scheduleSessionReminder(session.subject, session.room);
    if (!res.granted || !res.notificationId) {
      setStatusNote("Notification permission denied.");
      return;
    }
    setReminderId(res.notificationId);
    setStatusNote("Reminder set! Notification arriving in 5 seconds.");
  };

  const handleCancelBooking = () => {
    if (!booking) return;
    Alert.alert(
      "Cancel booking",
      `Cancel your booking for ${session.subject}?`,
      [
        { text: "Keep", style: "cancel" },
        {
          text: "Cancel booking",
          style: "destructive",
          onPress: () => cancelMutation.mutate(booking.id),
        },
      ]
    );
  };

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

      {!booking ? (
        <PrimaryButton
          title="Book this session"
          onPress={() =>
            navigation.navigate("BookSession", { sessionId: session.id })
          }
        />
      ) : (
        <View>
          <Text style={styles.bookedLabel}>
            {booking.checked_in
              ? "✓ Checked in to this session"
              : "You booked this session."}
          </Text>

          <View style={styles.actionRow}>
            <Pressable
              disabled={booking.checked_in || checkInMutation.isPending}
              style={[
                styles.checkInBtn,
                booking.checked_in && styles.btnDisabled,
              ]}
              onPress={handleCheckIn}
            >
              <Text style={styles.checkInText}>
                {booking.checked_in ? "Checked in" : "Check in"}
              </Text>
            </Pressable>

            <Pressable
              style={styles.remindBtn}
              onPress={handleToggleReminder}
            >
              <Text style={styles.remindText}>
                {reminderId ? "Cancel reminder" : "Remind me"}
              </Text>
            </Pressable>
          </View>

          {statusNote ? (
            <View style={styles.noteBox}>
              <Text style={styles.noteText}>{statusNote}</Text>
            </View>
          ) : null}

          <Pressable
            disabled={cancelMutation.isPending}
            style={styles.cancelBtn}
            onPress={handleCancelBooking}
          >
            <Text style={styles.cancelText}>Cancel booking</Text>
          </Pressable>
        </View>
      )}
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
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 18,
  },
  infoLabel: { fontSize: 12, color: "#64748B", marginTop: 6 },
  infoValue: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#1E293B",
    marginTop: 2,
  },
  bookedLabel: {
    textAlign: "center",
    fontSize: 13,
    fontWeight: "bold",
    color: "#15803D",
    marginBottom: 10,
  },
  actionRow: { flexDirection: "row", gap: 10, marginBottom: 12 },
  checkInBtn: {
    flex: 1,
    backgroundColor: "#1E293B",
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: "center",
  },
  btnDisabled: { opacity: 0.5 },
  checkInText: { color: "#FFFFFF", fontWeight: "bold", fontSize: 15 },
  remindBtn: {
    flex: 1,
    backgroundColor: "#FEF08A",
    borderWidth: 1,
    borderColor: "#FACC15",
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: "center",
  },
  remindText: { color: "#1E293B", fontWeight: "bold", fontSize: 15 },
  noteBox: {
    backgroundColor: "#FEF9C3",
    borderWidth: 1,
    borderColor: "#FDE68A",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  noteText: { color: "#854D0E", fontSize: 13, textAlign: "center" },
  cancelBtn: {
    borderWidth: 1,
    borderColor: "#DC2626",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  cancelText: { color: "#DC2626", fontWeight: "bold", fontSize: 15 },
});