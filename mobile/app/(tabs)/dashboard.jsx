import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../lib/auth.js";
import { apiGet } from "../../lib/api.js";
import { colors, spacing, radius } from "../../lib/theme.js";

function KpiCard({ label, value, unit, delta, color }) {
  const isPositive = delta > 0;
  const isNegative = delta < 0;
  return (
    <View style={styles.kpiCard}>
      <Text style={styles.kpiLabel}>{label}</Text>
      <View style={styles.kpiRow}>
        <Text style={[styles.kpiValue, color && { color }]}>{value}</Text>
        {unit && <Text style={styles.kpiUnit}>{unit}</Text>}
      </View>
      {delta !== undefined && (
        <Text style={[styles.kpiDelta, isPositive ? styles.deltaPos : isNegative ? styles.deltaNeg : styles.deltaNeu]}>
          {isPositive ? "▲" : isNegative ? "▼" : "─"} {Math.abs(delta)}
        </Text>
      )}
    </View>
  );
}

function QuickLink({ icon, label, badge, route }) {
  return (
    <TouchableOpacity style={styles.quickLink} onPress={() => router.push(route)}>
      <View style={styles.quickLinkIcon}>
        <Text style={{ fontSize: 22 }}>{icon}</Text>
        {badge > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge > 99 ? "99+" : badge}</Text>
          </View>
        )}
      </View>
      <Text style={styles.quickLinkLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function DashboardScreen() {
  const { user } = useAuth();

  const { data: me } = useQuery({
    queryKey: ["me"],
    queryFn: () => apiGet("/api/me"),
  });

  const storeId = me?.stores?.[0]?.id;

  const { data: queueData } = useQuery({
    queryKey: ["approvals-queue"],
    queryFn: () => apiGet("/api/approvals/queue"),
    refetchInterval: 60_000,
  });

  const { data: reportData } = useQuery({
    queryKey: ["report", storeId],
    queryFn: () => apiGet(`/api/reports?storeId=${storeId}`),
    enabled: !!storeId,
  });

  const pendingCount = queueData?.items?.length ?? 0;
  const kpis = reportData?.kpis ?? {};
  const storeName = me?.stores?.[0]?.name ?? "店舗";

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.greeting}>こんにちは</Text>
        <Text style={styles.storeName}>{storeName}</Text>
      </View>

      {pendingCount > 0 && (
        <TouchableOpacity style={styles.alert} onPress={() => router.push("/(tabs)/approvals")}>
          <Text style={styles.alertText}>🔔 承認待ちが {pendingCount} 件あります</Text>
          <Text style={styles.alertArrow}>→</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.sectionTitle}>今月の実績</Text>
      <View style={styles.kpiGrid}>
        <KpiCard label="口コミ" value={kpis.reviewCount ?? 0} unit="件" delta={kpis.reviewCountDelta} />
        <KpiCard label="平均評価" value={kpis.avgRating ?? "–"} unit="/5" color={colors.p600} />
        <KpiCard label="返信率" value={kpis.replyRate ?? 0} unit="%" color={kpis.replyRate >= 80 ? colors.ok : colors.warn} />
        <KpiCard label="投稿数" value={kpis.publishedPosts ?? 0} unit="件" />
      </View>

      <Text style={styles.sectionTitle}>クイックアクセス</Text>
      <View style={styles.quickGrid}>
        <QuickLink icon="✅" label="承認キュー" badge={pendingCount} route="/(tabs)/approvals" />
        <QuickLink icon="💬" label="口コミ返信" badge={0} route="/(tabs)/reviews" />
        <QuickLink icon="📊" label="月次レポート" route="/(tabs)/report" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  header: { marginBottom: spacing.md },
  greeting: { fontSize: 13, color: colors.muted, fontWeight: "600" },
  storeName: { fontSize: 22, fontWeight: "800", color: colors.ink },
  alert: {
    backgroundColor: colors.warnBg, borderRadius: radius.md,
    padding: spacing.md, marginBottom: spacing.md,
    flexDirection: "row", alignItems: "center",
    borderLeftWidth: 4, borderLeftColor: colors.warn,
  },
  alertText: { flex: 1, color: colors.warn, fontWeight: "700", fontSize: 14 },
  alertArrow: { color: colors.warn, fontWeight: "700" },
  sectionTitle: { fontSize: 13, fontWeight: "700", color: colors.muted, marginBottom: spacing.sm, marginTop: spacing.md },
  kpiGrid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  kpiCard: {
    flex: 1, minWidth: "45%", backgroundColor: colors.surface,
    borderRadius: radius.md, padding: spacing.md,
    borderWidth: 1, borderColor: colors.line,
  },
  kpiLabel: { fontSize: 11, color: colors.muted, fontWeight: "600", marginBottom: 4 },
  kpiRow: { flexDirection: "row", alignItems: "baseline", gap: 3 },
  kpiValue: { fontSize: 26, fontWeight: "800", color: colors.ink },
  kpiUnit: { fontSize: 12, color: colors.muted },
  kpiDelta: { fontSize: 11, fontWeight: "600", marginTop: 3 },
  deltaPos: { color: colors.ok },
  deltaNeg: { color: colors.risk },
  deltaNeu: { color: colors.muted },
  quickGrid: { flexDirection: "row", gap: spacing.sm },
  quickLink: {
    flex: 1, backgroundColor: colors.surface, borderRadius: radius.md,
    padding: spacing.md, alignItems: "center",
    borderWidth: 1, borderColor: colors.line,
  },
  quickLinkIcon: { position: "relative", marginBottom: 6 },
  quickLinkLabel: { fontSize: 11, color: colors.ink2, fontWeight: "600", textAlign: "center" },
  badge: {
    position: "absolute", top: -6, right: -8,
    backgroundColor: colors.risk, borderRadius: radius.full,
    minWidth: 18, height: 18, paddingHorizontal: 4,
    alignItems: "center", justifyContent: "center",
  },
  badgeText: { fontSize: 10, color: "#fff", fontWeight: "800" },
});
