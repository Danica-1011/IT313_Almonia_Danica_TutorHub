import React from "react";
import { Text, Pressable, StyleSheet } from "react-native";

type FilterChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export default function FilterChip({
  label,
  selected,
  onPress,
}: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    backgroundColor: "#FEF9C3",
    borderWidth: 1,
    borderColor: "#FDE68A",
    marginRight: 8,
  },
  chipSelected: {
    backgroundColor: "#1A1751",
    borderColor: "#1A1751",
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#713F12",
  },
  chipTextSelected: {
    color: "#FEF08A",
  },
});