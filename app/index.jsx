import { useRef, useState } from "react";
import { Image, StyleSheet, View } from "react-native";
import ActionButton from "../components/ActionButton";
import FokusButton from "../components/FokusButton";
import Footer from "../components/Footer";
import Timer from "../components/Timer";

const pomodoro = [
  {
    id: "focus",
    initialValue: 25,
    image: require("./pomodoro.png"),
    display: "Foco",
  },
  {
    id: "long",
    initialValue: 15,
    image: require("./long.png"),
    display: "Pausa Longa",
  },
  {
    id: "short",
    initialValue: 5,
    image: require("./short.png"),
    display: "Pausa Curta",
  },
];

export default function Index() {
  const [timerType, setTimerType] = useState(pomodoro[0]);
  const [timerRunning, setTimerRunning] = useState(false);
  const [seconds, setSeconds] = useState(pomodoro[0].initialValue);

  const timerRef = useRef(null);

  const clear = () => {
    if (timerRef.current != null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
      setTimerRunning(false);
    }
  };

  const toggleTimerType = (newTimerType) => {
    setTimerType(newTimerType);
    setSeconds(newTimerType.initialValue);
    clear();
  };

  const toogleTimer = () => {
    if (timerRef.current) {
      clear();
      return;
    }

    setTimerRunning(true);

    const id = setInterval(() => {
      setSeconds((oldState) => {
        if (oldState === 0) {
          clear();
          return timerType.initialValue;
        }
        return oldState - 1;
      });
      console.log("timer rolando");
    }, 1000);

    timerRef.current = id;
  };

  return (
    <View style={styles.container}>
      <Image source={timerType.image} />
      <View style={styles.actions}>
        <View style={styles.buttons}>
          {pomodoro.map((p) => (
            <ActionButton
              key={p.id}
              display={p.display}
              active={p.id === timerType.id}
              onPress={() => toggleTimerType(p)}
            />
          ))}
        </View>
        <Timer timer={seconds} />
        <FokusButton
          onPress={toogleTimer}
          isRunning={timerRunning}
          title={timerRunning ? "Pausar" : "Começar"}
        />
        <Footer />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#021123",
    gap: 40,
  },
  actions: {
    padding: 24,
    backgroundColor: "#14448080",
    borderRadius: 32,
    borderWidth: 2,
    borderColor: "#144480",
    width: "80%",
    gap: 32,
  },
  buttons: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
  },
});
