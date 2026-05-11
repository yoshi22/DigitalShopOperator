// screens/audit-log.jsx — 監査ログ

const SEED_LOGS = [
  { id: 1,  user: "佐藤 由香", action: "投稿案を承認",        target: "Salon Lumo — Googleマップ 梅雨ケア投稿",     ts: Date.now() - 300000   },
  { id: 2,  user: "AI店長",   action: "口コミ返信案を生成",   target: "Salon Lumo — ☆2クレーム口コミ",             ts: Date.now() - 900000   },
  { id: 3,  user: "佐藤 由香", action: "メッセージ送信",       target: "atelier 25 オーナー",                      ts: Date.now() - 3600000  },
  { id: 4,  user: "田中 美咲", action: "投稿を承認（オーナー）",target: "Salon Lumo — Instagram スタッフ紹介",       ts: Date.now() - 7200000  },
  { id: 5,  user: "AI店長",   action: "リスクアラートを検出", target: "競合「HAIR CRAFT」スコア上昇",              ts: Date.now() - 10800000 },
  { id: 6,  user: "佐藤 由香", action: "NGワードを追加",       target: "「絶対に」「最高品質」",                    ts: Date.now() - 14400000 },
  { id: 7,  user: "佐藤 由香", action: "月次レポートを作成",   target: "atelier 25 — 2026年5月",                  ts: Date.now() - 86400000 },
  { id: 8,  user: "AI店長",   action: "投稿案を自動生成",     target: "EBINA SPA — 全チャネル 6件",               ts: Date.now() - 90000000 },
  { id: 9,  user: "鈴木 由起", action: "プラン変更を申請（オーナー）",target: "Standard → Pro",                   ts: Date.now() - 172800000 },
  { id: 10, user: "佐藤 由香", action: "競合分析を実行",       target: "Salon Lumo — 近隣5店舗分析",               ts: Date.now() - 180000000 },
  { id: 11, user: "AI店長",   action: "口コミを自動分類",     target: "今月 新着14件 / 低評価4件フラグ",           ts: Date.now() - 259200000 },
  { id: 12, user: "佐藤 由香", action: "店舗追加",            target: "café omote 鎌倉",                          ts: Date.now() - 432000000 },
  { id: 13, user: "AI店長",   action: "AIに問い合わせ",       target: "今月のスコア分析",                         ts: Date.now() - 600000    },
  { id: 14, user: "佐藤 由香", action: "投稿を編集",          target: "Bloom Nail — 7月キャンペーン案",            ts: Date.now() - 1800000   },
  { id: 15, user: "海老名 恵", action: "写真を送付（オーナー）",target: "EBINA SPA — メニュー写真 5枚",            ts: Date.now() - 3800000   },
];

const ACTION_COLORS = {
  "承認":     { bg: "var(--p-50)",      color: "var(--p-700)"  },
  "生成":     { bg: "var(--info-bg)",   color: "var(--info)"   },
  "送信":     { bg: "#ECF1F6",          color: "#3A5A78"       },
  "検出":     { bg: "var(--warn-bg)",   color: "var(--warn)"   },
  "追加":     { bg: "var(--bg-soft)",   color: "var(--ink-2)"  },
  "作成":     { bg: "var(--p-50)",      color: "var(--p-600)"  },
  "変更":     { bg: "var(--warn-bg)",   color: "var(--warn)"   },
  "分析":     { bg: "#F0EAF5",          color: "#7A4FA3"       },
  "分類":     { bg: "var(--bg-soft)",   color: "var(--muted)"  },
  "問い合わせ":{ bg: "var(--info-bg)",  color: "var(--info)"   },
  "編集":     { bg: "var(--bg-soft)",   color: "var(--ink-2)"  },
  "削除":     { bg: "var(--risk-bg)",   color: "var(--risk)"   },
};

const getActionStyle = (action) => {
  for (const [key, style] of Object.entries(ACTION_COLORS)) {
    if (action.includes(key)) return style;
  }
  return { bg: "var(--bg-soft)", color: "var(--muted)" };
};

const auditRelTime = (ts) => {
  const mins = Math.floor((Date.now() - ts) / 60000);
  if (mins < 1) return "たった今";
  if (mins < 60) return `${mins}分前`;
  if (mins < 1440) return `${Math.floor(mins/60)}時間前`;
  if (mins < 10080) return `${Math.floor(mins/1440)}日前`;
  return new Date(ts).toLocaleDateString("ja-JP");
};

const USER_FILTERS  = ["全員", "佐藤 由香", "AI店長", "田中 美咲", "鈴木 由起", "海老名 恵"];
const ACTION_FILTERS = ["すべて", "承認", "生成", "送信", "検出", "編集", "削除"];

const AuditLog = () => {
  const [extraLogs, setExtraLogs] = useLocalState("dso:audit-log", []);
  const [userFilter, setUserFilter]     = React.useState("全員");
  const [actionFilter, setActionFilter] = React.useState("すべて");
  const [search, setSearch] = React.useState("");

  /* Listen for runtime audit events */
  React.useEffect(() => {
    const handler = (e) => {
      const { action, target } = e.detail || {};
      if (!action) return;
      setExtraLogs(prev => [
        { id: Date.now(), user: "佐藤 由香", action, target: target || "", ts: Date.now() },
        ...prev,
      ].slice(0, 50));
    };
    window.addEventListener("dso:audit-log", handler);
    return () => window.removeEventListener("dso:audit-log", handler);
  }, [setExtraLogs]);

  const allLogs = React.useMemo(() => {
    const merged = [...extraLogs, ...SEED_LOGS];
    merged.sort((a, b) => b.ts - a.ts);
    return merged;
  }, [extraLogs]);

  const filtered = React.useMemo(() => {
    let list = allLogs;
    if (userFilter !== "全員") list = list.filter(l => l.user === userFilter);
    if (actionFilter !== "すべて") list = list.filter(l => l.action.includes(actionFilter));
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(l => l.action.toLowerCase().includes(q) || l.target.toLowerCase().includes(q) || l.user.toLowerCase().includes(q));
    }
    return list;
  }, [allLogs, userFilter, actionFilter, search]);

  return (
    <div style={{ display: "flex", height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)" }}>
      <Sidebar active="audit" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar sub="設定 / 監査" title="監査ログ" />
        <div className="tc-scroll" style={{ flex: 1, overflow: "auto", padding: 28 }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>

            {/* Filters */}
            <div style={{
              display: "flex", gap: 12, alignItems: "center", marginBottom: 20,
              flexWrap: "wrap",
            }}>
              {/* Search */}
              <div style={{
                flex: 1, minWidth: 200,
                display: "flex", alignItems: "center", gap: 8,
                background: "var(--surface)", border: "1px solid var(--line-2)",
                borderRadius: 8, padding: "7px 12px",
              }}>
                {React.cloneElement(I.search, { size: 14, stroke: "var(--muted)" })}
                <input value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="アクション・対象・ユーザーで検索"
                  style={{ border: "none", background: "transparent", fontSize: 13, color: "var(--ink)", outline: "none", fontFamily: "var(--font-jp)", flex: 1 }}
                />
              </div>

              {/* User filter */}
              <select value={userFilter} onChange={e => setUserFilter(e.target.value)}
                style={{ padding: "8px 12px", border: "1px solid var(--line-2)", borderRadius: 8, fontSize: 13, fontFamily: "var(--font-jp)", color: "var(--ink)", background: "var(--surface)" }}>
                {USER_FILTERS.map(f => <option key={f}>{f}</option>)}
              </select>

              {/* Action filter */}
              <select value={actionFilter} onChange={e => setActionFilter(e.target.value)}
                style={{ padding: "8px 12px", border: "1px solid var(--line-2)", borderRadius: 8, fontSize: 13, fontFamily: "var(--font-jp)", color: "var(--ink)", background: "var(--surface)" }}>
                {ACTION_FILTERS.map(f => <option key={f}>{f}</option>)}
              </select>

              <div style={{ fontSize: 12, color: "var(--muted)", whiteSpace: "nowrap" }}>
                {filtered.length} 件
              </div>
            </div>

            {/* Log table */}
            <div className="tc-card" style={{ overflow: "hidden" }}>
              {/* Header */}
              <div style={{
                display: "grid", gridTemplateColumns: "1fr 2fr 3fr auto",
                padding: "10px 16px",
                borderBottom: "1px solid var(--line)",
                background: "var(--bg-soft)",
              }}>
                {["ユーザー", "アクション", "対象", "日時"].map(h => (
                  <div key={h} style={{ fontSize: 11.5, fontWeight: 700, color: "var(--muted)", letterSpacing: ".06em" }}>{h}</div>
                ))}
              </div>

              {/* Rows */}
              {filtered.length === 0 && (
                <div style={{ padding: 40, textAlign: "center", color: "var(--muted)", fontSize: 13 }}>
                  ログが見つかりません
                </div>
              )}
              {filtered.map((log, idx) => {
                const st = getActionStyle(log.action);
                return (
                  <div key={log.id} style={{
                    display: "grid", gridTemplateColumns: "1fr 2fr 3fr auto",
                    padding: "12px 16px",
                    borderBottom: idx < filtered.length - 1 ? "1px solid var(--line)" : "none",
                    alignItems: "start",
                    transition: "background .1s",
                  }}>
                    {/* User */}
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{
                        width: 26, height: 26, borderRadius: "50%", flexShrink: 0,
                        background: log.user === "AI店長" ? "var(--p-500)" : "var(--p-100)",
                        display: "grid", placeItems: "center",
                        color: log.user === "AI店長" ? "#fff" : "var(--p-700)",
                        fontSize: 10, fontWeight: 700,
                      }}>
                        {log.user === "AI店長"
                          ? React.cloneElement(I.bot, { size: 12, stroke: "#fff" })
                          : log.user.slice(0, 2)}
                      </div>
                      <div style={{ fontSize: 12.5, color: "var(--ink-2)", fontWeight: 600 }}>{log.user}</div>
                    </div>

                    {/* Action */}
                    <div>
                      <span style={{
                        fontSize: 12, fontWeight: 700, padding: "3px 9px",
                        background: st.bg, color: st.color, borderRadius: 6,
                      }}>
                        {log.action}
                      </span>
                    </div>

                    {/* Target */}
                    <div style={{ fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.5 }}>{log.target}</div>

                    {/* Time */}
                    <div style={{ fontSize: 11.5, color: "var(--muted-2)", whiteSpace: "nowrap" }}>{auditRelTime(log.ts)}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

window.AuditLog = AuditLog;
