import { useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, ActivityIndicator, Alert,
} from "react-native";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiPost } from "../../lib/api.js";
import { APPROVAL_ACTIONS, APPROVAL_TARGET_TYPES, isOwnerPendingReply } from "../../lib/contracts.js";
import { StatusBadge } from "../../lib/components/StatusBadge.jsx";
import { Stars } from "../../lib/components/Stars.jsx";
import { colors, spacing, radius } from "../../lib/theme.js";

const CHANNEL_LABEL = { google: "Google", insta: "Instagram", line: "LINE" };

function ReviewCard({ item, expanded, onToggle, onApprove, onRevise, loading }) {
  const [comment, setComment] = useState("");
  const [showComment, setShowComment] = useState(false);

  return (
    <View style={[styles.card, item.risk && styles.cardRisk]}>
      {item.risk && (
        <View style={styles.riskBanner}>
          <Text style={styles.riskBannerText}>⚠️ 低評価口コミ — 要確認</Text>
        </View>
      )}
      <View style={styles.cardBody}>
        <View style={styles.metaRow}>
          {item.rating != null && <Stars value={item.rating} size={12} />}
          <Text style={styles.authorName}>{item.authorName} 様</Text>
          <StatusBadge
            variant="info"
            label={CHANNEL_LABEL[item.channel] ?? item.channel}
            style={styles.channelBadge}
          />
        </View>
        <Text style={styles.reviewText} numberOfLines={expanded ? undefined : 3}>
          {item.body}
        </Text>

        <TouchableOpacity style={styles.replyToggle} onPress={onToggle}>
          <Text style={styles.replyToggleLabel}>
            AI返信案 {expanded ? "▲" : "▼"}
          </Text>
          {expanded && item.reply?.body && (
            <Text style={styles.replyText}>{item.reply.body}</Text>
          )}
        </TouchableOpacity>

        {expanded && (
          <>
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
                    onRevise(item.reply?.id, comment);
                    setShowComment(false);
                    setComment("");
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
                onPress={() => onApprove(item.reply?.id)}
                disabled={loading}
              >
                {loading
                  ? <ActivityIndicator color="#fff" size="small" />
                  : <Text style={styles.approveBtnText}>承認して投稿 ✓</Text>}
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </View>
  );
}

function ApprovedCard({ item }) {
  return (
    <View style={[styles.card, styles.cardApproved]}>
      <View style={styles.metaRow}>
        {item.rating != null && <Stars value={item.rating} size={11} />}
        <Text style={styles.authorName}>{item.authorName} 様</Text>
        <Text style={styles.approvedBadge}>✓ 承認済</Text>
      </View>
      <Text style={styles.reviewTextMuted} numberOfLines={2}>{item.body}</Text>
    </View>
  );
}

export default function ReviewsScreen() {
  const qc = useQueryClient();
  const [expandedId, setExpandedId] = useState(null);
  const [processingId, setProcessingId] = useState(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["reviews-pending"],
    queryFn: () => apiGet("/api/reviews?status=operator_reviewed"),
    refetchInterval: 60_000,
  });

  const approveMutation = useMutation({
    mutationFn: ({ replyId, action, comment }) =>
      apiPost("/api/approvals", { targetType: APPROVAL_TARGET_TYPES.reply, targetId: replyId, action, comment }),
    onMutate: ({ replyId }) => setProcessingId(replyId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reviews-pending"] });
      setExpandedId(null);
    },
    onError: (err) => Alert.alert("エラー", err.message),
    onSettled: () => setProcessingId(null),
  });

  const items = data?.reviews ?? [];
  const pending = items.filter(isOwnerPendingReply);
  const approved = items.filter(r => !isOwnerPendingReply(r));

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.p500} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <View style={styles.countBar}>
        <Text style={styles.countText}>
          未承認 <Text style={{ color: pending.length > 0 ? colors.risk : colors.p600 }}>{pending.length}</Text>件
        </Text>
        <TouchableOpacity onPress={() => refetch()}>
          <Text style={styles.refreshText}>更新</Text>
        </TouchableOpacity>
      </View>

      {pending.length === 0 && (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyIcon}>✅</Text>
          <Text style={styles.emptyTitle}>全ての返信を承認しました</Text>
          <Text style={styles.emptySubtitle}>返信は順次投稿されます</Text>
        </View>
      )}

      {pending.map(item => (
        <ReviewCard
          key={item.id}
          item={item}
          expanded={expandedId === item.id}
          onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
          loading={processingId === item.reply?.id}
          onApprove={(replyId) => approveMutation.mutate({ replyId, action: APPROVAL_ACTIONS.approve })}
          onRevise={(replyId, comment) => approveMutation.mutate({ replyId, action: APPROVAL_ACTIONS.revise, comment })}
        />
      ))}

      {approved.length > 0 && (
        <>
          <Text style={styles.sectionLabel}>承認済み {approved.length}件</Text>
          {approved.map(item => (
            <ApprovedCard key={item.id} item={item} />
          ))}
        </>
      )}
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
  sectionLabel: {
    fontSize: 11, fontWeight: "700", color: colors.muted,
    marginTop: spacing.lg, marginBottom: spacing.sm, letterSpacing: 0.6,
  },
  card: {
    backgroundColor: colors.surface, borderRadius: radius.lg,
    marginBottom: spacing.sm, borderWidth: 1, borderColor: colors.line,
    overflow: "hidden",
  },
  cardRisk: { borderColor: "#F2C9BE" },
  cardApproved: { opacity: 0.65 },
  riskBanner: {
    backgroundColor: "#FFF3F0", paddingHorizontal: spacing.md, paddingVertical: 6,
    borderBottomWidth: 1, borderBottomColor: "#F2C9BE",
  },
  riskBannerText: { fontSize: 11, color: "#7A2A1F", fontWeight: "700" },
  cardBody: { padding: spacing.md },
  metaRow: { flexDirection: "row", alignItems: "center", gap: spacing.xs, marginBottom: spacing.xs },
  authorName: { fontSize: 11.5, color: colors.muted, flex: 1 },
  channelBadge: { marginLeft: "auto" },
  approvedBadge: { fontSize: 10.5, fontWeight: "700", color: colors.p600 },
  reviewText: { fontSize: 12.5, color: colors.ink2, lineHeight: 20, marginBottom: spacing.sm },
  reviewTextMuted: { fontSize: 12, color: colors.ink2, lineHeight: 18, marginTop: 4 },
  replyToggle: {
    backgroundColor: colors.p50, borderRadius: radius.sm,
    borderWidth: 1, borderColor: colors.p200, borderStyle: "dashed",
    padding: spacing.sm, marginBottom: spacing.sm,
  },
  replyToggleLabel: { fontSize: 10.5, fontWeight: "700", color: colors.p700 },
  replyText: { fontSize: 12, color: colors.ink2, lineHeight: 22, marginTop: 6 },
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
  reviseBtnText: { color: colors.p600, fontWeight: "700", fontSize: 13 },
  approveBtn: {
    flex: 1.3, backgroundColor: colors.p500,
    borderRadius: radius.md, padding: spacing.sm, alignItems: "center",
  },
  approveBtnText: { color: "#fff", fontWeight: "800", fontSize: 13 },
  emptyBox: { alignItems: "center", paddingVertical: spacing.xl },
  emptyIcon: { fontSize: 40, marginBottom: spacing.sm },
  emptyTitle: { fontSize: 15, fontWeight: "700", color: colors.ink, marginBottom: 4 },
  emptySubtitle: { fontSize: 12.5, color: colors.muted },
});
