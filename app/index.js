import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Farmer App</Text>

      <Link href="/onboarding" style={styles.link}>Onboarding</Link>
      <Link href="/training" style={styles.link}>Training Manual</Link>
      <Link href="/cycles" style={styles.link}>Planting Cycles</Link>
      <Link href="/reminders" style={styles.link}>Reminders</Link>
      <Link href="/progress" style={styles.link}>Farmer Progress</Link>
      <Link href="/map" style={styles.link}>Map</Link>
      <Link href="/profile" style={styles.link}>Profile</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  link: { fontSize: 18, marginVertical: 5, color: "blue" },
});
