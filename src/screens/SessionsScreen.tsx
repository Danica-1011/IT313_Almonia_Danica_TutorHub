import React, { useMemo, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useSessions } from "@/hooks/useSessions";
import { useBookings } from "@/hooks/useBookings";
import { useFilterStore } from "@/store/useFilterStore";
import { type FilterCategory, filterSessions } from "@/utils/filterSessions";
import { hasConflict } from "@/utils/hasConflict";
import { SessionsTabProps } from "@/navigation/types";
import SessionCard from "@/components/SessionCard";
import FilterChip from "@/components/FilterChip";
import StatusView from "@/components/StatusView";

const CATEGORIES: FilterCategory[] = [
  "All",
  "Programming",
  "Math",
  "Science",
  "Languages",
  "Business",
];

export default function SessionsScreen({ navigation }: SessionsTabProps) {
  const {
    data: sessions = [],
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  } = useSessions();
  const { data: bookings = [] } = useBookings();

  const query = useFilterStore((s) => s.query);
  const category = useFilterStore((s) => s.category);
  const setQuery = useFilterStore((s) => s.setQuery);
  const setCategory = useFilterStore((s) => s.setCategory);
  const clearFilters = useFilterStore((s) => s.clearFilters);

  const bookedSessions = useMemo(() => {
    const ids = new Set(bookings.map((b) => b.session_id));
    return sessions.filter((s) => ids.has(s.id));
  }, [sessions, bookings]);

  const filtered = useMemo(
    () => filterSessions(sessions, query, category),
    [sessions, query, category]
  );

  const handleOpenSession = useCallback(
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

  const hasActiveFilter = query.trim() !== "" || category !== "All";

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search subject or tutor"
          placeholderTextColor="#94A3B8"
          value={query}
          onChangeText={setQuery}
        />
        {hasActiveFilter ? (
          <Pressable style={styles.clearBtn} onPress={clearFilters}>
            <Text style={styles.clearBtnText}>Clear</Text>
          </Pressable>
        ) : null}
      </View>

      <View style={styles.chipsRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CATEGORIES.map((cat) => (
            <FilterChip
              key={cat}
              label={cat}
              selected={category === cat}
              onPress={() => setCategory(cat)}
            />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        ListHeaderComponent={
          <Text style={styles.countHeader}>
            {filtered.length}{" "}
            {filtered.length === 1 ? "session" : "sessions"} this week
          </Text>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No sessions match your search.</Text>
        }
        renderItem={({ item }) => {
          const booking = bookings.find((b) => b.session_id === item.id);
          const isBooked = Boolean(booking);
          const isConflict =
            !isBooked && hasConflict(item, bookedSessions) !== null;

          return (
            <SessionCard
              session={item}
              booked={isBooked}
              checkedIn={Boolean(booking?.checked_in)}
              conflict={isConflict}
              onPress={handleOpenSession}
            />
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  searchRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  searchInput: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: "#1E293B",
  },
  clearBtn: {
    backgroundColor: "#FEF08A",
    borderWidth: 1,
    borderColor: "#FACC15",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  clearBtnText: { fontSize: 13, fontWeight: "bold", color: "#1E293B" },
  chipsRow: { marginTop: 12, marginBottom: 8 },
  countHeader: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "600",
    marginVertical: 8,
  },
  emptyText: {
    textAlign: "center",
    color: "#64748B",
    fontSize: 15,
    marginTop: 40,
  },
});