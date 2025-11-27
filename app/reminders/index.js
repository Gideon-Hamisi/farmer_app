import * as Notifications from "expo-notifications";
import { useEffect, useState } from "react";
import { Button, Platform, StyleSheet, Text, View } from "react-native";

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function Reminders() {
  const [permission, setPermission] = useState(null);
  const [notificationId, setNotificationId] = useState(null);

  // Request permissions
  useEffect(() => {
    if (Platform.OS === "web") return; // Avoids errors on web

    const getPermissions = async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      setPermission(status === "granted");
    };

    getPermissions();
  }, []);

  // Schedule a notification
  const scheduleReminder = async () => {
    if (!permission) {
      alert("Please enable notifications first.");
      return;
    }

    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: "Farm Reminder",
        body: "Time to check your crops!",
      },
      trigger: { seconds: 5 }, // Schedules after 5 seconds
    });

    setNotificationId(id);
    alert("Reminder set! It will trigger in 5 seconds.");
  };

  // Cancel the scheduled notification
  const cancelReminder = async () => {
    if (notificationId) {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
      alert("Reminder canceled.");
      setNotificationId(null);
    } else {
      alert("No reminder to cancel.");
    }
  };

  if (Platform.OS === "web") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Notifications not supported on Web</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Farm Reminders</Text>

      <Button title="Set Reminder (5s)" onPress={scheduleReminder} />
      <View style={{ height: 15 }} />
      <Button title="Cancel Reminder" color="red" onPress={cancelReminder} />

      {!permission && (
        <Text style={{ marginTop: 20, color: "gray" }}>
          Notifications permission is required.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
