import { Pressable, StyleSheet, Text } from "react-native";

export default function ActionButton({
  currentType,
  activeType,
  setTimerType,
}) {
  return (
    <Pressable
      key={currentType.id}
      style={currentType.id === activeType.id && styles.button_action_active}
      onPress={() => setTimerType(currentType)}
    >
      <Text style={styles.button_action_text}>{currentType.display}</Text>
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
