import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme.js";

export function Stars({ value = 0, size = 14 }) {
  return (
    <View style={styles.row}>
      {[1, 2, 3, 4, 5].map(i => (
        <Text key={i} style={{ fontSize: size, color: i <= value ? "#F59E0B" : colors.line }}>
          ★
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 1 },
});
