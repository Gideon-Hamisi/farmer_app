import { StyleSheet, Text, View } from "react-native";

export default function Cycles() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Planting Cycles</Text>
      <Text>Track crop cycles for each farmer.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 50 },
  title: { fontSize: 24, fontWeight: "bold" },
});
