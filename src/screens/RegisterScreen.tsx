import React, { useState } from "react";
import {
  Text,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  Alert,
  StyleSheet,
} from "react-native";
import { registerWithEmail } from "@/services/authApi";
import { RegisterScreenProps } from "@/navigation/types";
import FormField from "@/components/FormField";
import PrimaryButton from "@/components/PrimaryButton";

export default function RegisterScreen({ navigation }: RegisterScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    confirm?: string;
    form?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);

  const handleRegister = async () => {
    Keyboard.dismiss();
    const next: { email?: string; password?: string; confirm?: string } = {};

    if (!email.trim().includes("@")) next.email = "Enter a valid email address.";
    if (password.length < 6)
      next.password = "Password must be at least 6 characters.";
    if (!confirm || confirm !== password)
      next.confirm = "Passwords do not match.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    try {
      setSubmitting(true);
      const res = await registerWithEmail(email, password);
      if (!res.session) {
        Alert.alert(
          "Account Created",
          "You can now log in with your email and password.",
          [{ text: "OK", onPress: () => navigation.navigate("Login") }]
        );
      }
    } catch (err) {
      setErrors({
        form:
          err instanceof Error ? err.message : "Could not create account.",
      });
    } finally {
      setSubmitting(false);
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
        <Text style={styles.brand}>Create Account</Text>
        <Text style={styles.subtitle}>Join TutorHub with your school email.</Text>

        <FormField
          label="Email"
          placeholder="you@ustp.edu.ph"
          value={email}
          onChangeText={setEmail}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <FormField
          label="Password"
          placeholder="At least 6 characters"
          value={password}
          onChangeText={setPassword}
          error={errors.password}
          secureTextEntry
        />

        <FormField
          label="Confirm Password"
          placeholder="Re-enter password"
          value={confirm}
          onChangeText={setConfirm}
          error={errors.confirm}
          secureTextEntry
        />

        {errors.form ? <Text style={styles.formError}>{errors.form}</Text> : null}

        <PrimaryButton
          title="Register"
          onPress={handleRegister}
          loading={submitting}
        />

        <Pressable
          style={styles.linkBtn}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.linkText}>Already have an account? Log in</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { flexGrow: 1, justifyContent: "center", padding: 24 },
  brand: { fontSize: 26, fontWeight: "bold", color: "#1E293B" },
  subtitle: { fontSize: 14, color: "#64748B", marginTop: 4, marginBottom: 24 },
  formError: { color: "#DC2626", fontSize: 13, marginBottom: 12 },
  linkBtn: { marginTop: 18, alignItems: "center" },
  linkText: { color: "#A16207", fontWeight: "bold", fontSize: 14 },
});