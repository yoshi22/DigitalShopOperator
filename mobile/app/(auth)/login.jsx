import { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ActivityIndicator, Alert,
} from "react-native";
import Constants from "expo-constants";
import { colors, spacing, radius } from "../../lib/theme.js";

const BASE_URL = Constants.expoConfig?.extra?.apiBase ?? "https://dso.example.jp";

export default function LoginScreen() {
  const [email, setEmail]   = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent]     = useState(false);

  const requestLink = async () => {
    if (!email.trim()) {
      Alert.alert("エラー", "メールアドレスを入力してください");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/auth/mobile/request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "送信に失敗しました");
      setSent(true);
    } catch (err) {
      Alert.alert("エラー", err.message);
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.icon}>📬</Text>
        <Text style={styles.title}>メールを確認してください</Text>
        <Text style={styles.sub}>
          {email} にログインリンクを送りました。{"\n"}
          メール内の「アプリでログイン」をタップしてください。
        </Text>
        <TouchableOpacity onPress={() => setSent(false)} style={styles.ghost}>
          <Text style={styles.ghostText}>別のアドレスで試す</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.inner}>
        <Text style={styles.logo}>店舗デジタル店長</Text>
        <Text style={styles.title}>ログイン</Text>
        <Text style={styles.sub}>メールアドレスを入力するとログインリンクを送ります</Text>

        <TextInput
          style={styles.input}
          placeholder="owner@example.jp"
          placeholderTextColor={colors.muted}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          value={email}
          onChangeText={setEmail}
          onSubmitEditing={requestLink}
          returnKeyType="send"
        />

        <TouchableOpacity
          style={[styles.btn, loading && styles.btnDisabled]}
          onPress={requestLink}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.btnText}>ログインリンクを送る</Text>}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  center: { alignItems: "center", justifyContent: "center", padding: spacing.xl },
  inner: { flex: 1, justifyContent: "center", padding: spacing.xl },
  logo: {
    fontSize: 13, fontWeight: "700", color: colors.p600,
    letterSpacing: 1, textTransform: "uppercase", marginBottom: spacing.xl,
  },
  title: { fontSize: 26, fontWeight: "800", color: colors.ink, marginBottom: spacing.sm },
  sub:   { fontSize: 14, color: colors.muted, lineHeight: 22, marginBottom: spacing.lg },
  input: {
    borderWidth: 1, borderColor: colors.line, borderRadius: radius.md,
    padding: spacing.md, fontSize: 16, color: colors.ink,
    backgroundColor: colors.surface, marginBottom: spacing.md,
  },
  btn: {
    backgroundColor: colors.p500, borderRadius: radius.md,
    padding: spacing.md, alignItems: "center",
  },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  icon: { fontSize: 48, marginBottom: spacing.md },
  ghost: { marginTop: spacing.lg },
  ghostText: { color: colors.p500, fontSize: 14, fontWeight: "600" },
});
