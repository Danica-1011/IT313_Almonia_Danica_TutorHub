import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  StyleSheet,
} from "react-native";
import { starterSessions } from "../data/sessions";
import { FilterCategory, filterSessions } from "../utils/filterSessions";
import SessionCard from "../components/SessionCard";
import FilterChip from "../components/FilterChip";

const CATEGORIES: FilterCategory[] = [
  "All",
  "Programming",
  "Math",
  "Science",
  "Languages",
  "Business",
];

import { SessionsTabProps } from "../navigation/types"; 

export default function SessionsScreen({ navigation }: SessionsTabProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FilterCategory>("All");
  const [refreshing, setRefreshing] = useState(false);

  const filtered = filterSessions(starterSessions, query, category);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 600);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search subject or tutor"
        placeholderTextColor="#94A3B8"
        value={query}
        onChangeText={setQuery}
      />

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
    backgroundColor: "#FFFDF2",
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  searchInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#FDE68A",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: "#1E293B",
  },
  chipsRow: {
    marginTop: 12,
    marginBottom: 8,
  },
  countHeader: {
    fontSize: 13,
    color: "#713F12",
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