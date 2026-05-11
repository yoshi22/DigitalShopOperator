import { View, Text, StyleSheet } from "react-native";
import { colors, radius } from "../theme.js";

const VARIANTS = {
  ok:   { bg: colors.okBg,   text: colors.ok   },
  warn: { bg: colors.warnBg, text: colors.warn  },
  risk: { bg: colors.riskBg, text: colors.risk  },
  info: { bg: colors.infoBg, text: colors.info  },
  mute: { bg: colors.line,   text: colors.muted },
};

export function StatusBadge({ variant = "ok", label }) {
  const v = VARIANTS[variant] ?? VARIANTS.mute;
  return (
    <View style={[styles.badge, { backgroundColor: v.bg }]}>
      <Text style={[styles.text, { color: v.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  text: { fontSize: 11, fontWeight: "700" },
});
