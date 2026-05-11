import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import Constants from "expo-constants";
import { useAuth } from "../../lib/auth.js";
import { colors, spacing } from "../../lib/theme.js";

const BASE_URL = Constants.expoConfig?.extra?.apiBase ?? "https://dso.example.jp";

export default function VerifyScreen() {
  const { token, email } = useLocalSearchParams();
  const { saveSession }  = useAuth();
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token || !email) {
      setError("無効なリンクです");
      return;
    }
    (async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/auth/mobile/verify`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, email }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "認証に失敗しました");
        await saveSession(data.accessToken, data.refreshToken, data.user);
        router.replace("/(tabs)/dashboard");
      } catch (err) {
        setError(err.message);
      }
    })();
  }, [token, email]);

  if (error) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorText}>{error}</Text>
        <Text style={styles.sub} onPress={() => router.replace("/(auth)/login")}>
          ログイン画面に戻る
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, styles.center]}>
      <ActivityIndicator size="large" color={colors.p500} />
      <Text style={styles.loading}>認証中…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  center:    { alignItems: "center", justifyContent: "center", padding: spacing.xl },
  loading:   { marginTop: spacing.md, color: colors.muted, fontSize: 14 },
  errorIcon: { fontSize: 40, marginBottom: spacing.md },
  errorText: { fontSize: 16, fontWeight: "700", color: colors.risk, textAlign: "center", marginBottom: spacing.md },
  sub:       { color: colors.p500, fontSize: 14, fontWeight: "600" },
});
