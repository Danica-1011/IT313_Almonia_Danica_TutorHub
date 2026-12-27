import { supabase } from "@/services/supabase";
import { Booking } from "@/types/tutoring";

export async function getBookings(): Promise<Booking[]> {
  // No user_id filter in app — Supabase RLS returns only own bookings (F17)
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error("Could not load your bookings.");
  }
  return (data ?? []) as Booking[];
}

export async function createBooking(input: {
  session_id: number;
  student_id: string;
  topic: string;
}): Promise<Booking> {
  const { data, error } = await supabase
    .from("bookings")
    .insert(input)
    .select()
    .single();

  if (error) {
    if (error.code === "23505") {
      throw new Error("You already booked this session.");
    }
    throw new Error("Could not save booking. Please try again.");
  }
  return data as Booking;
}

export async function deleteBooking(bookingId: number): Promise<void> {
  const { error } = await supabase
    .from("bookings")
    .delete()
    .eq("id", bookingId);

  if (error) {
    throw new Error("Could not cancel booking.");
  }
}

export async function checkInBooking(bookingId: number): Promise<void> {
  const { error } = await supabase
    .from("bookings")
    .update({ checked_in: true })
    .eq("id", bookingId);

  if (error) {
    throw new Error("Could not update check-in status.");
  }
}