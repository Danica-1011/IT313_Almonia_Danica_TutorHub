import React, { useState } from "react";
import {
  Text,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  StyleSheet,
} from "react-native";
import { signInWithEmail } from "@/services/authApi";
import { LoginScreenProps } from "@/navigation/types";
import FormField from "@/components/FormField";
import PrimaryButton from "@/components/PrimaryButton";

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    form?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    Keyboard.dismiss();
    const next: { email?: string; password?: string } = {};
    if (!email.trim().includes("@")) next.email = "Enter a valid email address.";
    if (password.length < 6)
      next.password = "Password must be at least 6 characters.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    try {
      setSubmitting(true);
      await signInWithEmail(email, password);
    } catch (err) {
      setErrors({
        form: err instanceof Error ? err.message : "Wrong email or password.",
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
        <Text style={styles.brand}>TutorHub</Text>
        <Text style={styles.subtitle}>Sign in to book a peer tutor.</Text>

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
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          error={errors.password}
          secureTextEntry
        />

        {errors.form ? <Text style={styles.formError}>{errors.form}</Text> : null}

        <PrimaryButton
          title="Log in"
          onPress={handleLogin}
          loading={submitting}
        />

        <Pressable
          style={styles.linkBtn}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.linkText}>New here? Create an account</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { flexGrow: 1, justifyContent: "center", padding: 24 },
  brand: { fontSize: 28, fontWeight: "bold", color: "#1E293B" },
  subtitle: { fontSize: 14, color: "#64748B", marginTop: 4, marginBottom: 24 },
  formError: { color: "#DC2626", fontSize: 13, marginBottom: 12 },
  linkBtn: { marginTop: 18, alignItems: "center" },
  linkText: { color: "#A16207", fontWeight: "bold", fontSize: 14 },
});