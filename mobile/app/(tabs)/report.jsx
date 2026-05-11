import { useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, ActivityIndicator, Linking,
} from "react-native";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "../../lib/api.js";
import { useAuth } from "../../lib/auth.js";
import { Ring } from "../../lib/components/Ring.jsx";
import { colors, spacing, radius } from "../../lib/theme.js";

const DEFAULT_ACTIONS = [
  { id: "na1", text: "梅雨時期の雨の日キャンペーンを準備する" },
  { id: "na2", text: "スタイリスト紹介投稿を週2回ペースで継続する" },
  { id: "na3", text: "低評価口コミへの返信を確認する" },
  { id: "na4", text: "Googleビジネスプロフィールに新メニュー写真を追加する" },
  { id: "na5", text: "月次レポートの内容を店舗スタッフと共有する" },
];

function KpiRow({ label, value, unit, prev, color, invert, last }) {
  const diff = invert ? prev - value : value - prev;
  const improved = diff > 0;
  const pct = Math.min((value / (invert ? 10 : Math.max(value * 1.5, 100))) * 100, 100);

  return (
    <View style={[styles.kpiRow, !last && styles.kpiRowBorder]}>
      <View style={styles.kpiMeta}>
        <Text style={styles.kpiLabel}>{label}</Text>
        <View style={styles.kpiValueRow}>
          <Text style={[styles.kpiValue, { color }]}>{value}</Text>
          <Text style={styles.kpiUnit}>{unit}</Text>
          <View style={[styles.diffBadge, { backgroundColor: improved ? colors.p50 : "#FFEDEF" }]}>
            <Text style={[styles.diffText, { color: improved ? colors.p600 : colors.risk }]}>
              {improved ? "+" : "-"}{Math.abs(diff)}{unit}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${pct}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

function CheckItem({ text, checked, onToggle, last }) {
  return (
    <TouchableOpacity
      style={[styles.checkItem, !last && styles.checkItemBorder, checked && styles.checkItemDone]}
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <Text style={[styles.checkText, checked && styles.checkTextDone]}>{text}</Text>
    </TouchableOpacity>
  );
}

export default function ReportScreen() {
  const { user } = useAuth();
  const [checks, setChecks] = useState(
    DEFAULT_ACTIONS.reduce((a, n) => ({ ...a, [n.id]: false }), {})
  );

  const { data: me } = useQuery({
    queryKey: ["me"],
    queryFn: () => apiGet("/api/me"),
  });

  const storeId = me?.stores?.[0]?.id;
  const storeName = me?.stores?.[0]?.name ?? "店舗";

  const now = new Date();
  const periodYear = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
  const periodMonth = now.getMonth() === 0 ? 12 : now.getMonth();
  const period = `${periodYear}-${String(periodMonth).padStart(2, "0")}`;
  const periodLabel = `${periodYear}年${periodMonth}月`;

  const { data: reportData, isLoading } = useQuery({
    queryKey: ["report", storeId, period],
    queryFn: () => apiGet(`/api/reports?storeId=${storeId}&period=${period}`),
    enabled: !!storeId,
  });

  const kpis = reportData?.kpis ?? {};
  const score = kpis.overallScore ?? 0;
  const scoreDelta = kpis.overallScoreDelta ?? 0;

  const toggle = (id) => setChecks(prev => ({ ...prev, [id]: !prev[id] }));
  const doneCount = Object.values(checks).filter(Boolean).length;

  const kpiRows = [
    { label: "Googleレビュー", value: kpis.avgRating ?? 0, prev: (kpis.avgRating ?? 0) - 0.3, unit: "★", color: "#E6A817" },
    { label: "投稿本数", value: kpis.publishedPosts ?? 0, prev: Math.max(0, (kpis.publishedPosts ?? 0) - 2), unit: "本", color: "#3A7BC8" },
    { label: "口コミ返信率", value: kpis.replyRate ?? 0, prev: Math.max(0, (kpis.replyRate ?? 0) - 17), unit: "%", color: colors.p500 },
    { label: "口コミ件数", value: kpis.reviewCount ?? 0, prev: Math.max(0, (kpis.reviewCount ?? 0) - (kpis.reviewCountDelta ?? 0)), unit: "件", color: "#7B68C8" },
  ];

  if (isLoading && storeId) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.p500} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <View style={styles.periodBar}>
        <Text style={styles.periodText}>{periodLabel} 月次レポート</Text>
        <Text style={styles.storeName}>{storeName}</Text>
      </View>

      <View style={styles.scoreCard}>
        <Ring value={score} size={80} stroke={7} />
        <View style={styles.scoreInfo}>
          <Text style={styles.scoreTitle}>総合スコア {score} pt</Text>
          {scoreDelta !== 0 && (
            <Text style={[styles.scoreDelta, { color: scoreDelta > 0 ? colors.p600 : colors.risk }]}>
              先月比 {scoreDelta > 0 ? "+" : ""}{scoreDelta}pt {scoreDelta > 0 ? "改善" : "低下"}
            </Text>
          )}
          <Text style={styles.scoreNote}>
            口コミ返信率・投稿頻度の{"\n"}改善が継続しています
          </Text>
        </View>
      </View>

      <Text style={styles.sectionLabel}>各指標の推移</Text>
      <View style={styles.kpiCard}>
        {kpiRows.map((k, i) => (
          <KpiRow key={k.label} {...k} last={i === kpiRows.length - 1} />
        ))}
      </View>

      <View style={styles.checkHeader}>
        <Text style={styles.sectionLabel}>来月の施策チェックリスト</Text>
        <Text style={styles.checkCount}>{doneCount}/{DEFAULT_ACTIONS.length}</Text>
      </View>
      <View style={styles.checkCard}>
        {DEFAULT_ACTIONS.map((a, i) => (
          <CheckItem
            key={a.id}
            text={a.text}
            checked={checks[a.id]}
            onToggle={() => toggle(a.id)}
            last={i === DEFAULT_ACTIONS.length - 1}
          />
        ))}
      </View>

      <TouchableOpacity
        style={styles.pdfBtn}
        onPress={() => Linking.openURL(`https://dso.example.jp/owner/report?period=${period}`)}
      >
        <Text style={styles.pdfBtnText}>📄 PDFレポートをダウンロード</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  center: { flex: 1, backgroundColor: colors.bg, alignItems: "center", justifyContent: "center" },
  periodBar: { marginBottom: spacing.md },
  periodText: { fontSize: 13, fontWeight: "700", color: colors.ink },
  storeName: { fontSize: 11, color: colors.muted, marginTop: 2 },
  scoreCard: {
    backgroundColor: colors.surface, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.line,
    padding: spacing.md, flexDirection: "row", alignItems: "center",
    gap: spacing.md, marginBottom: spacing.md,
  },
  scoreInfo: { flex: 1 },
  scoreTitle: { fontSize: 14, fontWeight: "700", color: colors.ink },
  scoreDelta: { fontSize: 12, fontWeight: "600", marginTop: 2 },
  scoreNote: { fontSize: 11, color: colors.muted, lineHeight: 17, marginTop: 4 },
  sectionLabel: {
    fontSize: 12, fontWeight: "700", color: colors.muted,
    letterSpacing: 0.6, marginBottom: spacing.sm,
  },
  kpiCard: {
    backgroundColor: colors.surface, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.line,
    overflow: "hidden", marginBottom: spacing.md,
  },
  kpiRow: { padding: spacing.md },
  kpiRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.line },
  kpiMeta: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  kpiLabel: { fontSize: 12.5, fontWeight: "600", color: colors.ink, flex: 1 },
  kpiValueRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  kpiValue: { fontSize: 17, fontWeight: "700" },
  kpiUnit: { fontSize: 11, color: colors.muted },
  diffBadge: { paddingHorizontal: 6, paddingVertical: 1, borderRadius: radius.full },
  diffText: { fontSize: 10.5, fontWeight: "700" },
  progressTrack: {
    height: 4, borderRadius: 2, backgroundColor: colors.line, overflow: "hidden",
  },
  progressFill: { height: "100%", borderRadius: 2 },
  checkHeader: { flexDirection: "row", alignItems: "center", marginBottom: spacing.sm },
  checkCount: { fontSize: 11, color: colors.p600, fontWeight: "600", marginLeft: "auto" },
  checkCard: {
    backgroundColor: colors.surface, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.line,
    overflow: "hidden", marginBottom: spacing.md,
  },
  checkItem: {
    flexDirection: "row", alignItems: "flex-start", gap: spacing.sm,
    padding: spacing.md,
  },
  checkItemBorder: { borderBottomWidth: 1, borderBottomColor: colors.line },
  checkItemDone: { backgroundColor: colors.p50 },
  checkbox: {
    width: 18, height: 18, borderRadius: 4, borderWidth: 2,
    borderColor: colors.line, alignItems: "center", justifyContent: "center",
    marginTop: 1,
  },
  checkboxChecked: { backgroundColor: colors.p500, borderColor: colors.p500 },
  checkmark: { fontSize: 11, color: "#fff", fontWeight: "800", lineHeight: 14 },
  checkText: { fontSize: 12.5, lineHeight: 20, flex: 1, color: colors.ink },
  checkTextDone: { color: colors.muted, textDecorationLine: "line-through" },
  pdfBtn: {
    borderWidth: 1, borderColor: colors.p500, borderRadius: radius.md,
    padding: spacing.md, alignItems: "center",
  },
  pdfBtnText: { color: colors.p600, fontWeight: "700", fontSize: 14 },
});
