import * as Notifications from "expo-notifications";

export async function setupNotifications() {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== "granted") return false;
  return true;
}
