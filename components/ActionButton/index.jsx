import { Pressable, StyleSheet, Text } from "react-native";

export default function ActionButton({ display, active, onPress }) {
  return (
    <Pressable style={active && styles.button_action_active} onPress={onPress}>
      <Text style={styles.button_action_text}>{display}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button_action_active: {
    backgroundColor: "#144480",
    borderRadius: 8,
  },
  button_action_text: {
    padding: 8,
    fontSize: 13,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
