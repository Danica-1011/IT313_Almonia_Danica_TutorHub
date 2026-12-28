import { supabase } from "@/services/supabase";

export async function signInWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    console.warn("SUPABASE LOGIN ERROR:", error.message);
    throw new Error("Wrong email or password.");
  }
  return data;
}

export async function registerWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
  });

  if (error) {
    console.warn("SUPABASE REGISTER ERROR:", error.message);
    if (error.message.toLowerCase().includes("already")) {
      throw new Error("An account with this email already exists.");
    }
    throw new Error("Could not create account. Please try again.");
  }
  return data;
}

export async function signOutUser() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error("Could not sign out. Please try again.");
  }
}