import { StyleSheet, Text, View } from "react-native";

export default function Progress() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Farmer Progress</Text>
      <Text>Upload photos, track growth stages, and monitor health.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 50 },
  title: { fontSize: 24, fontWeight: "bold" },
});
