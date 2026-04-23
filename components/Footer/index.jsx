import { StyleSheet, Text, View } from "react-native";

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.footer_text}>
        Projeto fictício e sem fins comerciais
      </Text>
      <Text style={styles.footer_text}>Desenvolvido por Alura.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: "auto",
    width: "80%",
  },
  footer_text: {
    textAlign: "center",
    color: "#98A0A8",
    fontSize: 13,
  },
});
