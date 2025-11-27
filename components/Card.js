import { StyleSheet, Text, View } from "react-native";

export default function Card({ title, children }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#fff",
    elevation: 2,
    marginVertical: 10,
  },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
});
