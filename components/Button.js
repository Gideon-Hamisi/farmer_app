import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Button({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.btn} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: "#2b8a3e",
    padding: 12,
    borderRadius: 8,
    marginVertical: 5,
  },
  text: { color: "#fff", textAlign: "center", fontSize: 16 },
});
