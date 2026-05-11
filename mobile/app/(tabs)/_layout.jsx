import { useEffect } from "react";
import { Tabs, router } from "expo-router";
import { Text } from "react-native";
import { useAuth } from "../../lib/auth.js";
import { registerForPushNotifications } from "../../lib/push.js";
import { colors } from "../../lib/theme.js";

export default function TabsLayout() {
  const { user, ready } = useAuth();

  useEffect(() => {
    if (ready && !user) {
      router.replace("/(auth)/login");
    }
  }, [ready, user]);

  useEffect(() => {
    if (user) {
      registerForPushNotifications().catch(() => {});
    }
  }, [user]);

  if (!ready || !user) return null;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor:   colors.p500,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.line },
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.p600,
        headerTitleStyle: { fontWeight: "700" },
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{ title: "ダッシュボード", tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🏠</Text> }}
      />
      <Tabs.Screen
        name="approvals"
        options={{ title: "承認", tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>✅</Text> }}
      />
      <Tabs.Screen
        name="reviews"
        options={{ title: "口コミ", tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>💬</Text> }}
      />
      <Tabs.Screen
        name="report"
        options={{ title: "レポート", tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📊</Text> }}
      />
    </Tabs>
  );
}
