// components/FAB.tsx
import React, { memo } from "react";
import { Pressable, StyleSheet, Text, ViewStyle, PressableProps } from "react-native";
import * as Haptics from "expo-haptics";
import { Colors } from "../constants/theme";

type Digit =
  | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9"
  | "+" | "-" | "x" | "÷" | "=" | "C" | "." | "del" | "+/-";

export interface FABProps
  extends Omit<PressableProps, "onPress" | "children" | "style"> {
  digit: Digit;
  onKey: (digit: Digit) => void;
  label?: string;
  size?: number;
  extended?: boolean;
  bg?: string;
  color?: string;
  style?: ViewStyle;
}

const FAB = memo(function FAB({
  digit,
  onKey,
  label,
  size = 64,
  extended = false,
  bg = Colors.darkGray,
  color = Colors.textPrimary,
  style,
  ...rest
}: FABProps) {
  const shape: ViewStyle = extended
    ? { height: size, borderRadius: size / 2, paddingHorizontal: 24 }
    : { width: size, height: size, borderRadius: size / 2 };

  return (
    <Pressable
      onPress={() => {
        Haptics.selectionAsync(); // vibración ligera al presionar
        onKey(digit);
      }}
      android_ripple={{ color: "rgba(255,255,255,0.15)", borderless: false }}
      style={[styles.base, shape, { backgroundColor: bg }, style]}
      {...rest}
    >
      <Text style={[styles.label, { color, fontSize: Math.min(22, size * 0.35) }]}>
        {label ?? digit}
      </Text>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  label: {
    fontWeight: "600",
  },
});

export default FAB;
