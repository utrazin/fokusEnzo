import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text } from "react-native";

export default function FokusButton({ onPress, isRunning, title }) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      {isRunning ? (
        <MaterialIcons name="pause" color="#000000" size={20} />
      ) : (
        <MaterialIcons name="play-arrow" color="#000000" size={20} />
      )}
      <Text style={styles.button_text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#B872FF",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 32,
    padding: 8,
    gap: 8,
    flexDirection: "row",
  },
  button_text: {
    fontSize: 18,
    color: "#021123",
    fontWeight: "bold",
  },
});
