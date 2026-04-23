import { StyleSheet, Text } from "react-native";

export default function Timer({ timer }) {
  const date = new Date(timer * 1000);
  const options = {
    minute: "2-digit",
    second: "2-digit",
  };

  return (
    <Text style={styles.timer}>
      {date.toLocaleTimeString("pt-BR", options)}
    </Text>
  );
}

const styles = StyleSheet.create({
  timer: {
    fontSize: 54,
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },
});
