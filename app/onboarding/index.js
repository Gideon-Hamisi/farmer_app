import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Onboarding() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Farmer Onboarding</Text>

      <Link href="/onboarding/register" style={styles.link}>
        Register New Farmer
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 50 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  link: { fontSize: 18, color: "blue", marginTop: 10 },
});
