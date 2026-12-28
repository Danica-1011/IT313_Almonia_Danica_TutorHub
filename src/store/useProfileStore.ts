import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

type ProfileState = {
  photosByUser: Record<string, string>;
  setPhotoForUser: (userId: string, uri: string) => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      photosByUser: {},
      setPhotoForUser: (userId, uri) =>
        set((state) => ({
          photosByUser: {
            ...state.photosByUser,
            [userId]: uri,
          },
        })),
    }),
    {
      name: "tutorhub:profile:v1",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);