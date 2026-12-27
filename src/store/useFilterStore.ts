import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { type FilterCategory } from "@/utils/filterSessions";

type FilterState = {
  query: string;
  category: FilterCategory;
  setQuery: (query: string) => void;
  setCategory: (category: FilterCategory) => void;
  clearFilters: () => void;
};

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      query: "",
      category: "All",
      setQuery: (query) => set({ query }),
      setCategory: (category) => set({ category }),
      clearFilters: () => set({ query: "", category: "All" }),
    }),
    {
      name: "tutorhub:filter:v1",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);