import { supabase } from "@/services/supabase";
import { TutorSession } from "@/types/tutoring";

export async function getSessions(): Promise<TutorSession[]> {
  const { data, error } = await supabase
    .from("sessions")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    throw new Error("Could not load tutoring sessions. Check your connection.");
  }

  return (data ?? []) as TutorSession[];
}