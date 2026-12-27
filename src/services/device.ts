import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export type PhotoResult = {
  permission: "granted" | "denied" | "blocked";
  uri: string | null;
};

export async function pickPhotoFromLibrary(): Promise<PhotoResult> {
  const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!perm.granted) {
    return {
      permission: perm.canAskAgain ? "denied" : "blocked",
      uri: null,
    };
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.7,
  });

  if (result.canceled) {
    return { permission: "granted", uri: null };
  }
  return { permission: "granted", uri: result.assets[0]?.uri ?? null };
}

export async function takePhotoWithCamera(): Promise<PhotoResult> {
  const perm = await ImagePicker.requestCameraPermissionsAsync();
  if (!perm.granted) {
    return {
      permission: perm.canAskAgain ? "denied" : "blocked",
      uri: null,
    };
  }

  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.7,
  });

  if (result.canceled) {
    return { permission: "granted", uri: null };
  }
  return { permission: "granted", uri: result.assets[0]?.uri ?? null };
}

export async function getCurrentPosition(): Promise<
  | { granted: true; lat: number; lng: number }
  | { granted: false; blocked: boolean }
> {
  const perm = await Location.requestForegroundPermissionsAsync();
  if (!perm.granted) {
    return { granted: false, blocked: !perm.canAskAgain };
  }

  const pos = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  return {
    granted: true,
    lat: pos.coords.latitude,
    lng: pos.coords.longitude,
  };
}

export async function scheduleSessionReminder(
  subject: string,
  room: string
): Promise<{ granted: boolean; notificationId: string | null }> {
  const perm = await Notifications.requestPermissionsAsync();
  if (!perm.granted) {
    return { granted: false, notificationId: null };
  }

  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: "TutorHub Reminder",
      body: `Your ${subject} session is coming up at ${room}!`,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 5,
    },
  });

  return { granted: true, notificationId: id };
}

export async function cancelSessionReminder(id: string): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(id);
}