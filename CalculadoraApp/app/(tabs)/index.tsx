import React, { useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import FAB from "../../components/FAB";
import { Colors } from "../../constants/theme";
import * as Haptics from "expo-haptics";

type Digit =
  | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9"
  | "+" | "-" | "x" | "÷" | "=" | "C" | "." | "del" | "+/-";

export default function CalculatorApp() {
  const [display, setDisplay] = useState("0");
  const [result, setResult] = useState("");

  const onKey = (d: Digit) => {
    Haptics.selectionAsync(); // vibración ligera al presionar cualquier botón

    if (d === "C") {
      setDisplay("0");
      setResult("");
      return;
    }

    if (d === "del") {
      setDisplay((prev) => (prev === "Error" || prev.length === 1 ? "0" : prev.slice(0, -1)));
      return;
    }

    if (d === "+/-") {
      setDisplay((prev) => {
        if (prev === "0" || prev === "Error") return prev;
        return prev.startsWith("-") ? prev.substring(1) : "-" + prev;
      });
      return;
    }

    if (d === "=") {
      try {
        const expression = display.replace(/x/g, "*").replace(/÷/g, "/");
        const calculated = eval(expression).toString();
        setResult(display);
        setDisplay(calculated);
      } catch {
        setDisplay("Error");
        setResult("");
      }
      return;
    }

    if (display === "Error") {
      setDisplay(d);
      return;
    }

    const lastChar = display.slice(-1);
    const isOperator = ["+", "-", "x", "÷"].includes(d);
    const lastIsOperator = ["+", "-", "x", "÷"].includes(lastChar);

    if (display === "0" && d !== ".") {
      setDisplay(d);
    } else if (lastIsOperator && isOperator) {
      setDisplay((prev) => prev.slice(0, -1) + d);
    } else {
      setDisplay((prev) => prev + d);
    }
  };

  const Row = ({ children }: { children: React.ReactNode }) => (
    <View style={styles.row}>{children}</View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.displayArea}>
        {result ? <Text style={styles.secondaryDisplay}>{result}</Text> : null}
        <Text
          style={[styles.primaryDisplay, { fontSize: display.length > 8 ? 48 : 64 }]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {display}
        </Text>
      </View>

      <Row>
        <FAB digit="C" onKey={onKey} bg={Colors.lightGray} color="black" />
        <FAB digit="+/-" onKey={onKey} bg={Colors.lightGray} color="black" />
        <FAB digit="del" onKey={onKey} bg={Colors.lightGray} color="black" />
        <FAB digit="÷" onKey={onKey} bg={Colors.orange} />
      </Row>

      <Row>
        <FAB digit="7" onKey={onKey} bg={Colors.darkGray} />
        <FAB digit="8" onKey={onKey} bg={Colors.darkGray} />
        <FAB digit="9" onKey={onKey} bg={Colors.darkGray} />
        <FAB digit="x" onKey={onKey} bg={Colors.orange} />
      </Row>

      <Row>
        <FAB digit="4" onKey={onKey} bg={Colors.darkGray} />
        <FAB digit="5" onKey={onKey} bg={Colors.darkGray} />
        <FAB digit="6" onKey={onKey} bg={Colors.darkGray} />
        <FAB digit="-" onKey={onKey} bg={Colors.orange} />
      </Row>

      <Row>
        <FAB digit="1" onKey={onKey} bg={Colors.darkGray} />
        <FAB digit="2" onKey={onKey} bg={Colors.darkGray} />
        <FAB digit="3" onKey={onKey} bg={Colors.darkGray} />
        <FAB digit="+" onKey={onKey} bg={Colors.orange} />
      </Row>

      <Row>
        <FAB digit="0" extended onKey={onKey} bg={Colors.darkGray} />
        <FAB digit="." onKey={onKey} bg={Colors.darkGray} />
        <FAB digit="=" onKey={onKey} bg={Colors.orange} />
      </Row>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 16,
    justifyContent: "flex-end",
  },
  displayArea: {
    minHeight: 120,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    marginBottom: 24,
  },
  secondaryDisplay: {
    color: Colors.textPrimary,
    fontSize: 32,
    opacity: 0.5,
  },
  primaryDisplay: {
    color: Colors.textPrimary,
    fontWeight: "300",
  },
  row: {
    flexDirection: "row",
    marginBottom: 12,
  },
});
