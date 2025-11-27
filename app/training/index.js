import { ScrollView, StyleSheet, Text } from "react-native";

export default function Training() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Training Manual</Text>
      <Text style={styles.text}>
        This section includes best farming practices, soil prep, watering schedule, pest management, etc.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  text: { fontSize: 16, lineHeight: 22 },
});
