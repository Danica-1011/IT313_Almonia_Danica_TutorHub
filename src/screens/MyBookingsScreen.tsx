import React, { useMemo, useCallback } from "react";
import { View, Text, SectionList, StyleSheet } from "react-native";
import { useSessions } from "@/hooks/useSessions";
import { useBookings } from "@/hooks/useBookings";
import { Day, TutorSession } from "@/types/tutoring";
import { MyBookingsTabProps } from "@/navigation/types";
import SessionCard from "@/components/SessionCard";
import StatusView from "@/components/StatusView";

const DAY_ORDER: Day[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_NAMES: Record<Day, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
};

type SectionItem = { session: TutorSession; checkedIn: boolean };

export default function MyBookingsScreen({ navigation }: MyBookingsTabProps) {
  const { data: sessions = [] } = useSessions();
  const {
    data: bookings = [],
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  } = useBookings();

  const sections = useMemo(() => {
    const grouped: Record<Day, SectionItem[]> = {
      Mon: [],
      Tue: [],
      Wed: [],
      Thu: [],
      Fri: [],
      Sat: [],
    };

    for (const b of bookings) {
      const found = sessions.find((s) => s.id === b.session_id);
      if (found) {
        grouped[found.day].push({ session: found, checkedIn: b.checked_in });
      }
    }

    return DAY_ORDER.filter((d) => grouped[d].length > 0).map((d) => ({
      title: DAY_NAMES[d],
      data: grouped[d],
    }));
  }, [bookings, sessions]);

  const handleOpen = useCallback(
    (sessionId: number) => {
      navigation.navigate("SessionDetails", { sessionId });
    },
    [navigation]
  );

  if (isLoading) return <StatusView loading />;
  if (isError) {
    return (
      <StatusView
        error={error instanceof Error ? error.message : "Failed to load."}
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <View style={styles.container}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => String(item.session.id)}
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        renderSectionHeader={({ section }) => (
          <Text style={styles.dayHeader}>{section.title}</Text>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No bookings yet.</Text>
        }
        ListFooterComponent={
          sections.length > 0 ? (
            <Text style={styles.rlsNote}>
              Only your own bookings appear here (RLS).
            </Text>
          ) : undefined
        }
        renderItem={({ item }) => (
          <SessionCard
            session={item.session}
            booked
            checkedIn={item.checkedIn}
            onPress={handleOpen}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", paddingHorizontal: 16 },
  dayHeader: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#854D0E",
    backgroundColor: "#FEF9C3",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginTop: 14,
    marginBottom: 8,
  },
  empty: {
    textAlign: "center",
    fontSize: 15,
    color: "#64748B",
    marginTop: 60,
  },
  rlsNote: {
    textAlign: "center",
    fontSize: 12,
    color: "#94A3B8",
    marginVertical: 14,
  },
});