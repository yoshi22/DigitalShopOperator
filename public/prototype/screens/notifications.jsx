// screens/notifications.jsx — 通知センター（右ドロワー）

const INIT_NOTIFS = [
  { id: 1, type: "appr",  title: "承認待ちが3件あります",             body: "Salon Lumo・atelier 25・EBINA SPA の投稿案をご確認ください。", ts: Date.now() - 1800000,  read: false },
  { id: 2, type: "ai",    title: "AIアラート: 低評価口コミを検出",     body: "Salon Lumo に☆2のクレーム口コミが投稿されました。早急な返信を推奨します。", ts: Date.now() - 3600000,  read: false },
  { id: 3, type: "msg",   title: "新着メッセージ: Salon Lumo オーナー", body: "「来月からInstagram投稿を増やしたい」というリクエストが届いています。", ts: Date.now() - 7200000,  read: false },
  { id: 4, type: "rep",   title: "月次レポート完成: atelier 25",       body: "5月の月次レポートが完成しました。オーナーへの送付前に最終確認をお願いします。", ts: Date.now() - 86400000, read: true },
  { id: 5, type: "ai",    title: "競合スコア変動アラート",             body: "近隣競合「HAIR CRAFT」のGoogleマップ評価が4.1→4.4に上昇しました。", ts: Date.now() - 172800000, read: true },
  { id: 6, type: "appr",  title: "承認期限切れ: Bloom Nail",           body: "投稿案の承認期限が過ぎています。オーナーへリマインドを送りますか？",  ts: Date.now() - 259200000, read: true },
];

const typeIcon = { appr: I.check, ai: I.bot, msg: I.msg, rep: I.doc };
const typeColor = { appr: "var(--p-500)", ai: "#7A4FA3", msg: "var(--info)", rep: "#A9762A" };
const typeBg    = { appr: "var(--p-50)", ai: "#F0EAF5", msg: "var(--info-bg)", rep: "var(--warn-bg)" };

const relTime = (ts) => {
  const mins = Math.floor((Date.now() - ts) / 60000);
  if (mins < 60) return `${mins}分前`;
  if (mins < 1440) return `${Math.floor(mins/60)}時間前`;
  return `${Math.floor(mins/1440)}日前`;
};

const TABS = ["すべて", "未読", "承認待ち", "AIアラート", "メッセージ"];
const tabFilter = (tab, ns) => {
  if (tab === "未読") return ns.filter(n => !n.read);
  if (tab === "承認待ち") return ns.filter(n => n.type === "appr");
  if (tab === "AIアラート") return ns.filter(n => n.type === "ai");
  if (tab === "メッセージ") return ns.filter(n => n.type === "msg");
  return ns;
};

const NotificationCenter = () => {
  const [open, setOpen] = React.useState(false);
  const [notifs, setNotifs] = useLocalState("dso:notifications", INIT_NOTIFS);
  const [tab, setTab] = React.useState("すべて");

  /* Register global toggle */
  React.useEffect(() => {
    window.__toggleNotifs = () => setOpen(o => !o);
    return () => { delete window.__toggleNotifs; };
  }, []);

  /* Broadcast unread count to TopBar */
  React.useEffect(() => {
    const count = notifs.filter(n => !n.read).length;
    window.dispatchEvent(new CustomEvent("dso:unread-change", { detail: count }));
  }, [notifs]);

  const markRead = (id) => setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const markAllRead = () => setNotifs(prev => prev.map(n => ({ ...n, read: true })));

  const visible = tabFilter(tab, notifs);
  const unreadCount = notifs.filter(n => !n.read).length;

  if (!open) return null;

  return (
    <div className="tc-notif-overlay">
      <div className="tc-notif-backdrop" onClick={() => setOpen(false)} />
      <div className="tc-notif-panel">
        {/* Header */}
        <div style={{
          padding: "16px 18px 0",
          borderBottom: "1px solid var(--line)",
          background: "var(--surface)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{ flex: 1, fontSize: 15, fontWeight: 700 }}>
              通知
              {unreadCount > 0 && (
                <span style={{
                  marginLeft: 8, fontSize: 11, fontWeight: 700,
                  background: "var(--p-500)", color: "#fff",
                  padding: "2px 8px", borderRadius: 99,
                }}>{unreadCount}</span>
              )}
            </div>
            {unreadCount > 0 && (
              <button onClick={markAllRead} style={{
                border: "none", background: "none", cursor: "pointer",
                fontSize: 12, color: "var(--p-600)", fontWeight: 600,
                fontFamily: "var(--font-jp)",
              }}>すべて既読</button>
            )}
            <button onClick={() => setOpen(false)} style={{
              border: "1px solid var(--line)", background: "none", borderRadius: 6,
              cursor: "pointer", width: 28, height: 28, display: "grid", placeItems: "center",
              color: "var(--muted)",
            }}>✕</button>
          </div>
          {/* Tabs */}
          <div style={{ display: "flex", gap: 0, overflowX: "auto" }} className="tc-scroll">
            {TABS.map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{
                  padding: "8px 12px", border: "none", background: "none",
                  fontSize: 12.5, fontWeight: tab === t ? 700 : 500,
                  color: tab === t ? "var(--ink)" : "var(--muted)",
                  borderBottom: `2px solid ${tab === t ? "var(--p-500)" : "transparent"}`,
                  cursor: "pointer", whiteSpace: "nowrap",
                  marginBottom: -1, fontFamily: "var(--font-jp)",
                }}>
                {t}
                {t === "未読" && unreadCount > 0 && (
                  <span style={{ marginLeft: 4, fontSize: 10.5, color: "var(--risk)" }}>{unreadCount}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div style={{ flex: 1, overflow: "auto" }} className="tc-scroll">
          {visible.length === 0 && (
            <div style={{ padding: 40, textAlign: "center", color: "var(--muted)", fontSize: 13 }}>
              通知はありません
            </div>
          )}
          {visible.map(n => (
            <div key={n.id}
              className={`tc-notif-item ${n.read ? "" : "unread"}`}
              onClick={() => markRead(n.id)}>
              {/* Icon */}
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: typeBg[n.type] || "var(--bg-soft)",
                display: "grid", placeItems: "center",
                color: typeColor[n.type] || "var(--muted)",
              }}>
                {React.cloneElement(typeIcon[n.type] || I.bell, { size: 16 })}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 13, fontWeight: n.read ? 500 : 700,
                  color: "var(--ink)", marginBottom: 3,
                }}>
                  {n.title}
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.5, marginBottom: 4 }}>
                  {n.body}
                </div>
                <div style={{ fontSize: 11, color: "var(--muted-2)" }}>{relTime(n.ts)}</div>
              </div>
              {!n.read && (
                <div style={{ width: 8, height: 8, borderRadius: 4, background: "var(--p-500)", flexShrink: 0 }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

window.NotificationCenter = NotificationCenter;
