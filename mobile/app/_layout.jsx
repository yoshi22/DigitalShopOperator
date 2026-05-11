import { useEffect, useRef } from "react";
import { Stack, router, usePathname } from "expo-router";
import { Linking } from "react-native";
import * as Notifications from "expo-notifications";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider, useAuth } from "../lib/auth.js";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
});

function RootNav() {
  const { user, ready } = useAuth();
  const notificationListener = useRef();
  const responseListener     = useRef();

  // Handle deep-link on cold start
  useEffect(() => {
    const handleUrl = ({ url }) => {
      if (!url) return;
      const parsed = Linking.parse(url);
      // dso://auth/callback?token=...&email=...
      if (parsed.path === "auth/callback") {
        const { token, email } = parsed.queryParams ?? {};
        if (token && email) {
          router.replace({ pathname: "/(auth)/verify", params: { token, email } });
        }
      }
    };
    Linking.getInitialURL().then(url => url && handleUrl({ url }));
    const sub = Linking.addEventListener("url", handleUrl);
    return () => sub.remove();
  }, []);

  // Handle push notification taps
  useEffect(() => {
    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      const { route } = response.notification.request.content.data ?? {};
      if (route) router.push(route);
    });
    return () => {
      if (responseListener.current) Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);

  if (!ready) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <RootNav />
        </AuthProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
