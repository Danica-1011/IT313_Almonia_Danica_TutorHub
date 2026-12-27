import React, { useState, useMemo, useLayoutEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  Alert,
  StyleSheet,
} from "react-native";
import { useSessions } from "@/hooks/useSessions";
import { useBookings, useBookSession } from "@/hooks/useBookings";
import { hasConflict } from "@/utils/hasConflict";
import { BookSessionProps } from "@/navigation/types";
import FormField from "@/components/FormField";
import PrimaryButton from "@/components/PrimaryButton";

export default function BookSessionScreen({
  route,
  navigation,
}: BookSessionProps) {
  const { data: sessions = [] } = useSessions();
  const { data: bookings = [] } = useBookings();
  const bookMutation = useBookSession();

  const session = sessions.find((s) => s.id === route.params.sessionId);

  const [studentId, setStudentId] = useState("");
  const [topic, setTopic] = useState("");
  const [errors, setErrors] = useState<{ studentId?: string; topic?: string }>(
    {}
  );

  useLayoutEffect(() => {
    if (session) {
      navigation.setOptions({ title: `Book ${session.subject}` });
    }
  }, [navigation, session]);

  const conflictSession = useMemo(() => {
    if (!session) return null;
    const bookedIds = new Set(bookings.map((b) => b.session_id));
    const bookedList = sessions.filter((s) => bookedIds.has(s.id));
    return hasConflict(session, bookedList);
  }, [session, sessions, bookings]);

  const handleSubmit = async () => {
    if (!session) return;
    Keyboard.dismiss();

    const nextErrors: { studentId?: string; topic?: string } = {};
    if (!/^\d{10}$/.test(studentId.trim())) {
      nextErrors.studentId = "A student ID has 10 digits.";
    }
    if (topic.trim().length < 5) {
      nextErrors.topic = "Describe the topic in at least 5 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      await bookMutation.mutateAsync({
        session_id: session.id,
        student_id: studentId.trim(),
        topic: topic.trim(),
      });
      navigation.goBack();
    } catch (err) {
      Alert.alert(
        "Cannot Book",
        err instanceof Error ? err.message : "Booking failed."
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {conflictSession ? (
          <View style={styles.conflictBox}>
            <Text style={styles.conflictTitle}>Schedule conflict</Text>
            <Text style={styles.conflictBody}>
              You already booked {conflictSession.subject} on{" "}
              {conflictSession.day} {conflictSession.start_time}–
              {conflictSession.end_time}.
            </Text>
          </View>
        ) : null}

        <FormField
          label="Student ID"
          placeholder="2023301234"
          value={studentId}
          onChangeText={setStudentId}
          error={errors.studentId}
          keyboardType="number-pad"
          maxLength={10}
        />

        <FormField
          label="What do you need help with?"
          placeholder="Describe your topic in at least 5 characters"
          value={topic}
          onChangeText={setTopic}
          error={errors.topic}
          multiline
        />

        <PrimaryButton
          title={conflictSession ? "Book anyway" : "Confirm booking"}
          onPress={handleSubmit}
          loading={bookMutation.isPending}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { padding: 20 },
  conflictBox: {
    backgroundColor: "#FEF9C3",
    borderColor: "#FACC15",
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
  },
  conflictTitle: { fontSize: 14, fontWeight: "bold", color: "#854D0E" },
  conflictBody: { fontSize: 13, color: "#713F12", marginTop: 3 },
});