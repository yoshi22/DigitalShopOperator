import { View, Text, StyleSheet } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { colors } from "../theme.js";

export function Ring({ value = 0, max = 100, size = 80, label }) {
  const r = (size - 12) / 2;
  const circ = 2 * Math.PI * r;
  const pct  = Math.min(Math.max(value / max, 0), 1);
  const dash  = pct * circ;

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={colors.line} strokeWidth={8} fill="none" />
        <Circle
          cx={size / 2} cy={size / 2} r={r}
          stroke={colors.p500} strokeWidth={8} fill="none"
          strokeDasharray={`${dash} ${circ - dash}`}
          strokeDashoffset={circ / 4}
          strokeLinecap="round"
        />
      </Svg>
      <View style={[styles.label, { width: size, height: size }]}>
        <Text style={styles.value}>{value}</Text>
        {label && <Text style={styles.sub}>{label}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: "relative" },
  label: {
    position: "absolute", top: 0, left: 0,
    alignItems: "center", justifyContent: "center",
  },
  value: { fontSize: 22, fontWeight: "800", color: colors.p700 },
  sub:   { fontSize: 11, color: colors.muted },
});
