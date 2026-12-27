import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getBookings,
  createBooking,
  deleteBooking,
  checkInBooking,
} from "@/services/bookingsApi";
import { useAuth } from "@/context/AuthContext";

export function useBookings() {
  const { session } = useAuth();
  const userId = session?.user.id;

  return useQuery({
    queryKey: ["bookings", userId],
    queryFn: getBookings,
    enabled: Boolean(userId),
    staleTime: 30 * 1000,
  });
}

export function useBookSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

export function useCancelBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

export function useCheckInBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: checkInBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}