import React, { useState } from "react";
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
import { useFilterStore } from "@/store/useFilterStore";
import { type FilterCategory, filterSessions } from "@/utils/filterSessions";
import { SessionsTabProps } from "@/navigation/types";
import SessionCard from "@/components/SessionCard";
import FilterChip from "@/components/FilterChip";

const CATEGORIES: FilterCategory[] = [
  "All",
  "Programming",
  "Math",
  "Science",
  "Languages",
  "Business",
];

export default function SessionsScreen({ navigation }: SessionsTabProps) {
  const { sessions, refetch } = useSessions();

  // Read with individual selectors, never the whole store (Requirement F9)
  const query = useFilterStore((s) => s.query);
  const category = useFilterStore((s) => s.category);
  const setQuery = useFilterStore((s) => s.setQuery);
  const setCategory = useFilterStore((s) => s.setCategory);
  const clearFilters = useFilterStore((s) => s.clearFilters);

  const [refreshing, setRefreshing] = useState(false);

  const filtered = filterSessions(sessions, query, category);
  const hasActiveFilter = query.trim() !== "" || category !== "All";

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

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
        refreshing={refreshing}
        onRefresh={handleRefresh}
        ListHeaderComponent={
          <Text style={styles.countHeader}>
            {filtered.length}{" "}
            {filtered.length === 1 ? "session" : "sessions"} this week
          </Text>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No sessions match your search.</Text>
        }
        renderItem={({ item }) => (
          <SessionCard
            session={item}
            booked={false}
            onPress={(id) =>
              navigation.navigate("SessionDetails", { sessionId: id })
            }
          />
        )}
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
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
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
  clearBtnText: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#1E293B",
  },
  chipsRow: {
    marginTop: 12,
    marginBottom: 8,
  },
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