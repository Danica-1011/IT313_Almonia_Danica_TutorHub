import { create } from "zustand";
import { type FilterCategory } from "@/utils/filterSessions";

type FilterState = {
  query: string;
  category: FilterCategory;
  setQuery: (query: string) => void;
  setCategory: (category: FilterCategory) => void;
  clearFilters: () => void;
};

export const useFilterStore = create<FilterState>((set) => ({
  query: "",
  category: "All",
  setQuery: (query) => set({ query }),
  setCategory: (category) => set({ category }),
  clearFilters: () => set({ query: "", category: "All" }),
}));