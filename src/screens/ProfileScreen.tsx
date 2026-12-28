import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  Linking,
  StyleSheet,
} from "react-native";
import { useAuth } from "@/context/AuthContext";
import { useBookings } from "@/hooks/useBookings";
import { useProfileStore } from "@/store/useProfileStore";
import {
  pickPhotoFromLibrary,
  takePhotoWithCamera,
} from "@/services/device";
import { signOutUser } from "@/services/authApi";

export default function ProfileScreen() {
  const { session } = useAuth();
  const { data: bookings = [] } = useBookings();

  const userId = session?.user.id ?? "";
  const photoUri = useProfileStore((s) =>
    userId ? s.photosByUser[userId] ?? null : null
  );
  const setPhotoForUser = useProfileStore((s) => s.setPhotoForUser);

  const [permStatus, setPermStatus] = useState<
    "idle" | "denied" | "blocked"
  >("idle");

  const checkedInCount = bookings.filter((b) => b.checked_in).length;

  const handleLibrary = async () => {
    const res = await pickPhotoFromLibrary();
    if (res.permission !== "granted") {
      setPermStatus(res.permission);
      return;
    }
    setPermStatus("idle");
    if (res.uri && userId) setPhotoForUser(userId, res.uri);
  };

  const handleCamera = async () => {
    const res = await takePhotoWithCamera();
    if (res.permission !== "granted") {
      setPermStatus(res.permission);
      return;
    }
    setPermStatus("idle");
    if (res.uri && userId) setPhotoForUser(userId, res.uri);
  };

  return (
    <View style={styles.container}>
      {photoUri ? (
        <Image source={{ uri: photoUri }} style={styles.photo} />
      ) : (
        <View style={styles.photoPlaceholder}>
          <Text style={styles.photoText}>No photo</Text>
        </View>
      )}

      <Text style={styles.email}>{session?.user.email ?? "Student"}</Text>
      <Text style={styles.stats}>
        {bookings.length} {bookings.length === 1 ? "booking" : "bookings"} ·{" "}
        {checkedInCount} checked in
      </Text>

      <View style={styles.photoBtnRow}>
        <Pressable style={styles.yellowBtn} onPress={handleLibrary}>
          <Text style={styles.yellowBtnText}>Choose photo</Text>
        </Pressable>

        <Pressable style={styles.outlineBtn} onPress={handleCamera}>
          <Text style={styles.outlineBtnText}>Take photo</Text>
        </Pressable>
      </View>

      {permStatus === "denied" ? (
        <View style={styles.permBox}>
          <Text style={styles.permLabel}>Permission denied</Text>
          <Text style={styles.permBody}>
            Tap the button again and allow access to set a photo.
          </Text>
        </View>
      ) : null}

      {permStatus === "blocked" ? (
        <View style={styles.permBox}>
          <Text style={styles.permLabel}>Permission blocked</Text>
          <Text style={styles.permBody}>
            Blocked. Open Settings to allow it.
          </Text>
          <Pressable
            style={styles.settingsLink}
            onPress={() => Linking.openSettings()}
          >
            <Text style={styles.settingsLinkText}>Open Settings</Text>
          </Pressable>
        </View>
      ) : null}

      <Pressable style={styles.logoutBtn} onPress={() => signOutUser()}>
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    padding: 24,
  },
  photo: {
    width: 116,
    height: 116,
    borderRadius: 58,
    borderWidth: 3,
    borderColor: "#FACC15",
    marginBottom: 14,
  },
  photoPlaceholder: {
    width: 116,
    height: 116,
    borderRadius: 58,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#FACC15",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  photoText: { color: "#64748B", fontSize: 13, fontWeight: "600" },
  email: { fontSize: 16, fontWeight: "bold", color: "#1E293B" },
  stats: { fontSize: 13, color: "#64748B", marginTop: 4, marginBottom: 22 },
  photoBtnRow: { flexDirection: "row", width: "100%", gap: 10 },
  yellowBtn: {
    flex: 1,
    backgroundColor: "#FEF08A",
    borderWidth: 1,
    borderColor: "#FACC15",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  yellowBtnText: { fontWeight: "bold", color: "#1E293B", fontSize: 14 },
  outlineBtn: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  outlineBtnText: { fontWeight: "bold", color: "#1E293B", fontSize: 14 },
  permBox: {
    width: "100%",
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    padding: 12,
    marginTop: 14,
  },
  permLabel: { fontSize: 12, color: "#64748B" },
  permBody: { fontSize: 13, fontWeight: "bold", color: "#1E293B", marginTop: 2 },
  settingsLink: { marginTop: 8 },
  settingsLinkText: { color: "#A16207", fontWeight: "bold", fontSize: 13 },
  logoutBtn: { marginTop: 26, padding: 10 },
  logoutText: { color: "#DC2626", fontWeight: "bold", fontSize: 15 },
});