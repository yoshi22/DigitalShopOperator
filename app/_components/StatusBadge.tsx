type StatusBadgeProps = {
  status?: string;
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const map: Record<string, [string, string]> = {
    "公開済み":     ["ok",   "公開済み"],
    "顧客承認待ち":  ["warn", "オーナー確認待ち"],
    "人間確認済み":  ["info", "人間確認済み"],
    "AI生成済み":    ["mute", "AI生成済み"],
    "下書き":       ["mute", "下書き"],
    "要確認":       ["risk", "要確認"],
    "作成中":       ["warn", "作成中"],
    "確認中":       ["info", "確認中"],
    "未着手":       ["mute", "未着手"],
    "完了":         ["ok",   "完了"],
  };
  const [tone, label] = map[status ?? ""] || ["mute", status ?? ""];
  return <span className={`tc-badge tc-badge-${tone}`}>{label}</span>;
}
