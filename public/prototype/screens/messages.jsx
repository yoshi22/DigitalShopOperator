// screens/messages.jsx — オーナー↔運用代行 メッセージ

const INIT_THREADS = [
  {
    id: "lumo",
    store: "Salon Lumo 表参道",
    owner: "田中 美咲",
    lastMsg: "来月からInstagramの投稿を増やしたいのですが",
    ts: Date.now() - 1800000,
    unread: 1,
    messages: [
      { id: 1, role: "owner", text: "こんにちは。先月の月次レポートありがとうございました。Googleマップの評価が上がってきているのが嬉しいです！", ts: Date.now() - 172800000 },
      { id: 2, role: "operator", text: "ありがとうございます！先月はスタッフ紹介の投稿が特に好評でした。引き続き頑張りましょう。", ts: Date.now() - 165600000 },
      { id: 3, role: "owner", text: "来月からInstagramの投稿を増やしたいのですが、対応可能でしょうか？", ts: Date.now() - 1800000 },
    ],
  },
  {
    id: "atel",
    store: "atelier 25 青山",
    owner: "鈴木 由起",
    lastMsg: "7月のキャンペーン企画についてご相談があります",
    ts: Date.now() - 86400000,
    unread: 0,
    messages: [
      { id: 1, role: "owner", text: "7月のキャンペーン企画についてご相談があります。夏の梅雨明けセールをやりたいと思っています。", ts: Date.now() - 86400000 },
      { id: 2, role: "operator", text: "承知いたしました！InstagramとGoogle投稿の両方でキャンペーン告知のご提案を作成します。来週中にご案内します。", ts: Date.now() - 79200000 },
    ],
  },
  {
    id: "ebina",
    store: "EBINA SPA 自由が丘",
    owner: "海老名 恵",
    lastMsg: "メニュー写真を新しく撮影しました",
    ts: Date.now() - 259200000,
    unread: 0,
    messages: [
      { id: 1, role: "owner", text: "メニュー写真を新しく撮影しました。GoogleマップとInstagramに追加してもらえますか？", ts: Date.now() - 259200000 },
      { id: 2, role: "operator", text: "ありがとうございます！写真をお送りいただければ、最適な形で掲載いたします。", ts: Date.now() - 252000000 },
    ],
  },
];

const MESSAGE_TEMPLATES = [
  { label: "承認のお礼", text: "コンテンツのご確認・ご承認ありがとうございます。引き続きよろしくお願いいたします。" },
  { label: "提案送付", text: "来月の投稿計画案を作成いたしました。ご確認のうえ、ご意見をお聞かせください。" },
  { label: "状況報告", text: "今月の運用状況をご報告いたします。Googleマップのスコアが先月比で改善しています。" },
  { label: "リマインド", text: "投稿案の承認をお待ちしております。ご確認をよろしくお願いいたします。" },
];

const messageRelTime = (ts) => {
  const mins = Math.floor((Date.now() - ts) / 60000);
  if (mins < 60) return `${mins}分前`;
  if (mins < 1440) return `${Math.floor(mins/60)}時間前`;
  return `${Math.floor(mins/1440)}日前`;
};

const MessagesView = () => {
  const [threads, setThreads] = useLocalState("dso:messages", INIT_THREADS);
  const [activeId, setActiveId] = React.useState("lumo");
  const [input, setInput] = React.useState("");
  const [showTemplates, setShowTemplates] = React.useState(false);
  const bottomRef = React.useRef(null);

  const active = threads.find(t => t.id === activeId) || threads[0];

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeId, threads]);

  const selectThread = (id) => {
    setActiveId(id);
    setThreads(prev => prev.map(t => t.id === id ? { ...t, unread: 0 } : t));
  };

  const sendMsg = (text) => {
    if (!text.trim()) return;
    const newMsg = { id: Date.now(), role: "operator", text: text.trim(), ts: Date.now() };
    setThreads(prev => prev.map(t =>
      t.id === activeId
        ? { ...t, messages: [...t.messages, newMsg], lastMsg: text.trim(), ts: Date.now() }
        : t
    ));
    setInput("");
    setShowTemplates(false);
    window.dispatchEvent(new CustomEvent("dso:audit-log", {
      detail: { action: "メッセージ送信", target: active?.store }
    }));
    /* Simulated owner reply */
    setTimeout(() => {
      const replies = [
        "ありがとうございます！よろしくお願いします。",
        "承知いたしました。確認してみます。",
        "素晴らしいです！ぜひお願いします。",
        "なるほど、ご提案ありがとうございます。",
      ];
      const reply = { id: Date.now()+1, role: "owner", text: replies[Math.floor(Math.random()*replies.length)], ts: Date.now()+1 };
      setThreads(prev => prev.map(t =>
        t.id === activeId
          ? { ...t, messages: [...t.messages, reply], lastMsg: reply.text, ts: Date.now()+1 }
          : t
      ));
    }, 1600);
  };

  return (
    <div style={{ display: "flex", height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)" }}>
      <Sidebar active="msg" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar sub="メッセージ" title="オーナー・スタッフとのやりとり" />
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>

          {/* Thread list */}
          <div style={{
            width: 280, flexShrink: 0,
            borderRight: "1px solid var(--line)",
            background: "var(--surface)",
            overflow: "auto",
          }} className="tc-scroll">
            <div style={{ padding: "12px 14px 8px", fontSize: 12, fontWeight: 700, color: "var(--muted)", letterSpacing: ".08em" }}>
              スレッド
            </div>
            {threads.map(t => (
              <div key={t.id}
                className={`tc-thread-item ${t.id === activeId ? "active" : ""}`}
                onClick={() => selectThread(t.id)}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div className="tc-avatar" style={{ flexShrink: 0 }}>
                    {t.owner.slice(0, 2)}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {t.store}
                      </div>
                      <div style={{ fontSize: 10.5, color: "var(--muted-2)", flexShrink: 0 }}>{messageRelTime(t.ts)}</div>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--ink-2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginTop: 2 }}>
                      {t.lastMsg}
                    </div>
                  </div>
                  {t.unread > 0 && (
                    <span style={{
                      width: 18, height: 18, borderRadius: 9,
                      background: "var(--p-500)", color: "#fff",
                      display: "grid", placeItems: "center",
                      fontSize: 10, fontWeight: 700, flexShrink: 0,
                    }}>{t.unread}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Conversation pane */}
          {active && (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
              {/* Conversation header */}
              <div style={{
                padding: "14px 20px",
                borderBottom: "1px solid var(--line)",
                background: "var(--surface)",
                display: "flex", alignItems: "center", gap: 12,
              }}>
                <div className="tc-avatar">{active.owner.slice(0,2)}</div>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700 }}>{active.store}</div>
                  <div style={{ fontSize: 11.5, color: "var(--muted)" }}>オーナー: {active.owner}</div>
                </div>
              </div>

              {/* Messages */}
              <div style={{ flex: 1, overflow: "auto", padding: "20px" }} className="tc-scroll">
                {active.messages.map(m => {
                  const isOp = m.role === "operator";
                  return (
                    <div key={m.id} style={{ marginBottom: 14, display: "flex", flexDirection: "column", alignItems: isOp ? "flex-end" : "flex-start" }}>
                      {!isOp && <div style={{ fontSize: 11.5, color: "var(--muted)", marginBottom: 4 }}>{active.owner}</div>}
                      {isOp && <div style={{ fontSize: 11.5, color: "var(--muted)", marginBottom: 4 }}>佐藤 由香（担当）</div>}
                      <div className={`tc-bubble ${isOp ? "tc-bubble-user" : "tc-bubble-ai"}`}>{m.text}</div>
                      <div style={{ fontSize: 10.5, color: "var(--muted-2)", marginTop: 4 }}>{messageRelTime(m.ts)}</div>
                    </div>
                  );
                })}
                <div ref={bottomRef} />
              </div>

              {/* Template picker */}
              {showTemplates && (
                <div style={{ padding: "10px 16px", borderTop: "1px solid var(--line)", background: "var(--bg-soft)" }}>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--muted)", marginBottom: 8 }}>テンプレートを挿入</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {MESSAGE_TEMPLATES.map(t => (
                      <button key={t.label} onClick={() => { setInput(t.text); setShowTemplates(false); }}
                        className="tc-btn tc-btn-secondary tc-btn-xs">{t.label}</button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div style={{
                padding: "12px 16px",
                borderTop: "1px solid var(--line)",
                background: "var(--surface)",
                display: "flex", gap: 8, alignItems: "flex-end",
              }}>
                <button onClick={() => setShowTemplates(s => !s)}
                  className="tc-btn tc-btn-ghost tc-btn-sm"
                  style={{ height: 42, width: 42, padding: 0, justifyContent: "center", flexShrink: 0 }}>
                  {I.layers}
                </button>
                <textarea value={input} onChange={e => setInput(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMsg(input); } }}
                  placeholder="メッセージを入力… (Enter で送信)"
                  rows={1}
                  style={{
                    flex: 1, padding: "9px 12px",
                    border: "1px solid var(--line-2)", borderRadius: 10,
                    fontSize: 13.5, fontFamily: "var(--font-jp)",
                    resize: "none", minHeight: 42, maxHeight: 120,
                    background: "var(--bg-soft)", color: "var(--ink)", outline: "none",
                  }}
                />
                <button onClick={() => sendMsg(input)} disabled={!input.trim()}
                  className="tc-btn tc-btn-primary tc-btn-sm"
                  style={{ height: 42, padding: "0 16px", flexShrink: 0 }}>
                  送信
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

window.MessagesView = MessagesView;
