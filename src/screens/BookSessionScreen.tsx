import React, { useState, useLayoutEffect } from "react";
import {
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  Alert,
  StyleSheet,
} from "react-native";
import { useSessions } from "@/hooks/useSessions";
import { BookSessionProps } from "@/navigation/types";
import FormField from "@/components/FormField";
import PrimaryButton from "@/components/PrimaryButton";

export default function BookSessionScreen({
  route,
  navigation,
}: BookSessionProps) {
  const { sessions } = useSessions();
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

  const handleSubmit = () => {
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

    Alert.alert(
      "Booking Confirmed",
      `You booked ${session?.subject ?? "this session"}.`,
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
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
        <Text style={styles.sessionInfo}>
          {session
            ? `${session.subject} · ${session.day} ${session.start_time}–${session.end_time}`
            : "Tutoring Session"}
        </Text>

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
          placeholder="e.g., Linked lists and pointer exercises"
          value={topic}
          onChangeText={setTopic}
          error={errors.topic}
          multiline
        />

        <PrimaryButton title="Confirm booking" onPress={handleSubmit} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { padding: 20 },
  sessionInfo: {
    backgroundColor: "#FEF9C3",
    borderColor: "#FDE68A",
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    fontWeight: "600",
    color: "#713F12",
    marginBottom: 18,
  },
});