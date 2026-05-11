import { useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, ActivityIndicator, Alert,
} from "react-native";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiPost } from "../../lib/api.js";
import { APPROVAL_ACTIONS } from "../../lib/contracts.js";
import { StatusBadge } from "../../lib/components/StatusBadge.jsx";
import { Stars } from "../../lib/components/Stars.jsx";
import { colors, spacing, radius } from "../../lib/theme.js";

const CHANNEL_LABEL = { google: "Google", insta: "Instagram", line: "LINE" };
const TYPE_LABEL    = { reply: "口コミ返信案", post: "投稿案" };

function ApprovalCard({ item, onApprove, onRevise, loading }) {
  const [comment, setComment] = useState("");
  const [showComment, setShowComment] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.tagRow}>
          <StatusBadge variant="info" label={CHANNEL_LABEL[item.channel] ?? item.channel} />
          <StatusBadge variant="mute" label={TYPE_LABEL[item.type] ?? item.type} />
          {item.risk && <StatusBadge variant="risk" label="要確認" />}
        </View>
        <Text style={styles.storeName}>{item.store}</Text>
      </View>

      {item.type === "reply" && item.reviewBody && (
        <View style={styles.reviewBox}>
          {item.rating && <Stars value={item.rating} size={12} />}
          <Text style={styles.reviewText} numberOfLines={3}>{item.reviewBody}</Text>
        </View>
      )}

      <View style={styles.bodyBox}>
        <Text style={styles.bodyLabel}>
          {item.type === "reply" ? "AI返信案" : "投稿テキスト"}
        </Text>
        <Text style={styles.bodyText}>{item.body}</Text>
      </View>

      {item.risk && (
        <View style={styles.riskAlert}>
          <Text style={styles.riskText}>⚠️ 価格・施術効果・クレーム表現を含む可能性があります。内容を確認の上、承認してください。</Text>
        </View>
      )}

      {showComment && (
        <TextInput
          style={styles.commentInput}
          placeholder="修正コメントを入力（任意）"
          placeholderTextColor={colors.muted}
          multiline
          numberOfLines={3}
          value={comment}
          onChangeText={setComment}
        />
      )}

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.reviseBtn}
          onPress={() => {
            if (showComment) {
              onRevise(item.id, comment);
            } else {
              setShowComment(true);
            }
          }}
          disabled={loading}
        >
          <Text style={styles.reviseBtnText}>
            {showComment ? "修正を依頼" : "修正依頼"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.approveBtn, loading && { opacity: 0.6 }]}
          onPress={() => onApprove(item.id)}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#fff" size="small" />
            : <Text style={styles.approveBtnText}>承認する ✓</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function ApprovalsScreen() {
  const qc = useQueryClient();
  const [processingId, setProcessingId] = useState(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["approvals-queue"],
    queryFn: () => apiGet("/api/approvals/queue"),
    refetchInterval: 60_000,
  });

  const approve = useMutation({
    mutationFn: ({ targetId, targetType, action, comment }) =>
      apiPost("/api/approvals", { targetType, targetId, action, comment }),
    onMutate: ({ targetId }) => setProcessingId(targetId),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["approvals-queue"] }); },
    onError: (err) => Alert.alert("エラー", err.message),
    onSettled: () => setProcessingId(null),
  });

  const items = data?.items ?? [];

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.p500} />
      </View>
    );
  }

  if (items.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyIcon}>✅</Text>
        <Text style={styles.emptyText}>承認待ちはありません</Text>
        <TouchableOpacity style={styles.refreshBtn} onPress={() => refetch()}>
          <Text style={styles.refreshText}>更新</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <View style={styles.countBar}>
        <Text style={styles.countText}>{items.length} 件 承認待ち</Text>
        <TouchableOpacity onPress={() => refetch()}>
          <Text style={styles.refreshText}>更新</Text>
        </TouchableOpacity>
      </View>
      {items.map(item => (
        <ApprovalCard
          key={item.id}
          item={item}
          loading={processingId === item.id}
          onApprove={(id) => approve.mutate({ targetId: id, targetType: item.type, action: APPROVAL_ACTIONS.approve })}
          onRevise={(id, comment) => approve.mutate({ targetId: id, targetType: item.type, action: APPROVAL_ACTIONS.revise, comment })}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  center: { flex: 1, backgroundColor: colors.bg, alignItems: "center", justifyContent: "center" },
  countBar: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    marginBottom: spacing.sm,
  },
  countText: { fontSize: 13, fontWeight: "700", color: colors.ink },
  refreshText: { fontSize: 13, color: colors.p500, fontWeight: "600" },
  card: {
    backgroundColor: colors.surface, borderRadius: radius.lg,
    padding: spacing.md, marginBottom: spacing.md,
    borderWidth: 1, borderColor: colors.line,
  },
  cardHeader: { marginBottom: spacing.sm },
  tagRow: { flexDirection: "row", gap: spacing.xs, marginBottom: spacing.xs, flexWrap: "wrap" },
  storeName: { fontSize: 14, fontWeight: "700", color: colors.ink },
  reviewBox: {
    backgroundColor: colors.bg, borderRadius: radius.sm,
    padding: spacing.sm, marginBottom: spacing.sm, gap: 4,
  },
  reviewText: { fontSize: 12.5, color: colors.ink2, lineHeight: 18 },
  bodyBox: {
    backgroundColor: "#EAF2EC", borderRadius: radius.sm,
    padding: spacing.sm, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: colors.p200,
  },
  bodyLabel: { fontSize: 11, fontWeight: "700", color: colors.p600, marginBottom: 4 },
  bodyText: { fontSize: 13.5, lineHeight: 20, color: colors.ink2 },
  riskAlert: {
    backgroundColor: colors.riskBg, borderRadius: radius.sm,
    padding: spacing.sm, marginBottom: spacing.sm,
    borderLeftWidth: 3, borderLeftColor: colors.risk,
  },
  riskText: { fontSize: 12, color: colors.risk, lineHeight: 18 },
  commentInput: {
    borderWidth: 1, borderColor: colors.line, borderRadius: radius.sm,
    padding: spacing.sm, fontSize: 13, color: colors.ink,
    backgroundColor: colors.bg, marginBottom: spacing.sm,
    minHeight: 72, textAlignVertical: "top",
  },
  actions: { flexDirection: "row", gap: spacing.sm },
  reviseBtn: {
    flex: 1, borderWidth: 1, borderColor: colors.p500,
    borderRadius: radius.md, padding: spacing.sm, alignItems: "center",
  },
  reviseBtnText: { color: colors.p600, fontWeight: "700", fontSize: 14 },
  approveBtn: {
    flex: 2, backgroundColor: colors.p500,
    borderRadius: radius.md, padding: spacing.sm, alignItems: "center",
  },
  approveBtnText: { color: "#fff", fontWeight: "800", fontSize: 14 },
  emptyIcon: { fontSize: 48, marginBottom: spacing.md },
  emptyText: { fontSize: 16, color: colors.muted, fontWeight: "600" },
  refreshBtn: { marginTop: spacing.md, padding: spacing.sm },
});
