// screens/ai-chat.jsx — AI店長チャット（専用画面 + フローティングFAB）
const { useState, useEffect, useRef, useCallback } = React;

/* ---------- AI scripted responses ---------- */
const AI_RESPONSES = [
  { pattern: /タスク|今日|優先/, reply: "本日のタスクは合計14件です。最優先は「Salon Lumo」の口コミ返信（低評価3件）と「kimono みやび」の月次レポート作成です。どちらから着手しますか？" },
  { pattern: /悪化|低下|下がった|スコア/, reply: "先月のスコア低下要因を分析しました。主因は口コミ返信速度（平均2.3日）の遅延です。競合「ヘアサロン光」は平均0.6日で返信しており、差が開いています。今週中に未返信6件を解消すると推定+4.2pt改善できます。" },
  { pattern: /キャンペーン|提案|投稿/, reply: "6月の投稿案を3本生成しました。①梅雨ケアヘアケア特集（Google投稿）、②スタッフ紹介リール（Instagram）、③7月予約先行受付キャンペーン（LINE）。詳細を確認しますか？" },
  { pattern: /競合|ライバル/, reply: "近隣競合5店舗の最新データを確認しました。「HAIR CRAFT 表参道」が先月Googleマップ評価を4.1→4.4に改善。口コミ件数も+18件増加しています。同店のレビュー返信戦略を参考にした対策案を作成できます。" },
  { pattern: /レポート|報告/, reply: "5月の月次レポートが完成しています。担当9店舗中7店舗で前月比スコア改善を達成。平均スコア+3.2ptは過去6ヶ月で最大の伸びです。オーナー向けレポートのハイライト文を自動生成しましょうか？" },
  { pattern: /承認|待ち/, reply: "現在の承認待ちは7件です。うち48時間以上経過したものが3件あります。「EBINA SPA」の写真投稿案と「Salon Lumo」のキャンペーン告知を優先的に確認いただくことをお勧めします。" },
  { pattern: /口コミ|レビュー/, reply: "今週の新着口コミは14件（Google 9件、Instagram 5件）です。うち低評価（☆3以下）が4件あり、AI返信案を作成済みです。最も急ぎのものは「Salon Lumo」への☆2クレームレビューです。" },
];

const getAIReply = (text) => {
  const matched = AI_RESPONSES.find(r => r.pattern.test(text));
  return matched
    ? matched.reply
    : "ご質問ありがとうございます。担当店舗のデータを確認中です。より詳細な分析が必要な場合は、対象店舗名と分析期間をお知らせください。";
};

const SUGGESTED = [
  "今日の優先タスクを教えて",
  "先月スコアが悪化した原因は？",
  "来月のキャンペーン投稿を提案して",
  "競合の最新動向は？",
  "承認待ちの件数と内容を確認",
];

const initMessages = [
  {
    id: "init",
    role: "ai",
    text: "こんにちは！AI店長です。担当店舗の運用に関する質問や分析依頼はなんでもどうぞ。口コミ返信・投稿企画・競合調査・レポート生成をサポートします。",
    ts: Date.now() - 60000,
  },
];

/* ---------- Shared chat logic hook ---------- */
const useAIChat = () => {
  const [messages, setMessages] = useLocalState("dso:ai-chat", initMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = useCallback((text) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), role: "user", text: text.trim(), ts: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      const aiMsg = { id: Date.now() + 1, role: "ai", text: getAIReply(text), ts: Date.now() };
      setMessages(prev => [...prev, aiMsg]);
      setLoading(false);
      window.dispatchEvent(new CustomEvent("dso:audit-log", {
        detail: { action: "AIに問い合わせ", target: text.slice(0, 30) }
      }));
    }, 900);
  }, [setMessages]);

  return { messages, input, setInput, loading, sendMessage };
};

/* ---------- Message bubble ---------- */
const Bubble = ({ msg }) => {
  const isUser = msg.role === "user";
  const t = new Date(msg.ts);
  const timeStr = `${t.getHours().toString().padStart(2,"0")}:${t.getMinutes().toString().padStart(2,"0")}`;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: isUser ? "flex-end" : "flex-start", marginBottom: 16 }}>
      {!isUser && (
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <div style={{
            width: 26, height: 26, borderRadius: "50%",
            background: "var(--p-500)", display: "grid", placeItems: "center",
          }}>
            <span style={{ color: "#fff", width: 14, height: 14, display: "grid", placeItems: "center" }}>
              {React.cloneElement(I.bot, { size: 13 })}
            </span>
          </div>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--p-700)" }}>AI店長</span>
        </div>
      )}
      <div className={`tc-bubble ${isUser ? "tc-bubble-user" : "tc-bubble-ai"}`}>{msg.text}</div>
      <div style={{ fontSize: 10.5, color: "var(--muted-2)", marginTop: 4 }}>{timeStr}</div>
    </div>
  );
};

/* ---------- Chat input bar ---------- */
const ChatInput = ({ value, onChange, onSend, loading, placeholder = "メッセージを入力…" }) => {
  const handleKey = (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); onSend(value); } };
  return (
    <div style={{
      padding: "12px 16px",
      borderTop: "1px solid var(--line)",
      background: "var(--surface)",
      display: "flex", gap: 8, alignItems: "flex-end",
    }}>
      <textarea value={value} onChange={e => onChange(e.target.value)} onKeyDown={handleKey}
        placeholder={placeholder}
        disabled={loading}
        style={{
          flex: 1, padding: "9px 12px",
          border: "1px solid var(--line-2)", borderRadius: 10,
          fontSize: 13.5, fontFamily: "var(--font-jp)",
          resize: "none", minHeight: 42, maxHeight: 120,
          background: "var(--bg-soft)", color: "var(--ink)",
          outline: "none",
        }}
        rows={1}
      />
      <button onClick={() => onSend(value)} disabled={loading || !value.trim()}
        className="tc-btn tc-btn-primary tc-btn-sm"
        style={{ height: 42, padding: "0 16px" }}>
        {loading ? "…" : "送信"}
      </button>
    </div>
  );
};

/* ============================================================
   AIChat — Full-screen sidebar view
   ============================================================ */
const AIChat = () => {
  const { messages, input, setInput, loading, sendMessage } = useAIChat();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div style={{ display: "flex", height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)" }}>
      <Sidebar active="ai" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar sub="AI店長" title="AI店長チャット" />
        <div style={{
          flex: 1, overflow: "auto", padding: "20px 24px",
          display: "flex", flexDirection: "column",
        }} className="tc-scroll">

          {/* Suggested prompts when near-empty */}
          {messages.length <= 1 && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 10, fontWeight: 600, letterSpacing: ".05em" }}>
                よく使われる質問
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {SUGGESTED.map(s => (
                  <button key={s} onClick={() => sendMessage(s)}
                    className="tc-btn tc-btn-secondary tc-btn-sm"
                    style={{ fontSize: 12.5 }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map(m => <Bubble key={m.id} msg={m} />)}
          {loading && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 26, height: 26, borderRadius: "50%", background: "var(--p-500)", display: "grid", placeItems: "center" }}>
                <span style={{ color: "#fff", width: 14, height: 14, display: "grid", placeItems: "center" }}>{React.cloneElement(I.bot, { size: 13 })}</span>
              </div>
              <div className="tc-bubble tc-bubble-ai" style={{ padding: "10px 16px" }}>
                <span style={{ display: "inline-flex", gap: 4 }}>
                  {[0,1,2].map(i => (
                    <span key={i} style={{
                      width: 6, height: 6, borderRadius: 3,
                      background: "var(--muted-2)",
                      display: "inline-block",
                      animation: `tcDot 1.2s ${i*0.2}s ease-in-out infinite`,
                    }} />
                  ))}
                </span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <ChatInput value={input} onChange={setInput} onSend={sendMessage} loading={loading} />
      </div>
    </div>
  );
};

/* ============================================================
   AIChatFab — Floating Action Button + Slide-over panel
   ============================================================ */
const AIChatFab = () => {
  const [open, setOpen] = useState(false);
  const { messages, input, setInput, loading, sendMessage } = useAIChat();
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, loading]);

  return (
    <>
      {/* FAB button */}
      <button onClick={() => setOpen(o => !o)} style={{
        position: "fixed", bottom: 28, right: 28, zIndex: 7000,
        width: 52, height: 52, borderRadius: "50%",
        background: "var(--p-500)", color: "#fff",
        border: "none", cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 4px 16px rgba(44,107,73,.45)",
        transition: "transform .15s",
      }}>
        {React.cloneElement(open ? I.edit : I.bot, { size: 22 })}
      </button>

      {/* Slide-over panel */}
      {open && (
        <div style={{
          position: "fixed", bottom: 92, right: 28, zIndex: 7000,
          width: 360, height: 520,
          background: "var(--surface)",
          border: "1px solid var(--line)",
          borderRadius: "var(--r-xl)",
          boxShadow: "var(--sh-3)",
          display: "flex", flexDirection: "column",
          overflow: "hidden",
        }}>
          {/* Panel header */}
          <div style={{
            padding: "14px 16px",
            borderBottom: "1px solid var(--line)",
            display: "flex", alignItems: "center", gap: 10,
            background: "var(--p-500)",
          }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(255,255,255,.2)", display: "grid", placeItems: "center" }}>
              {React.cloneElement(I.bot, { size: 16, stroke: "#fff" })}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>AI店長</div>
              <div style={{ fontSize: 10.5, color: "rgba(255,255,255,.7)" }}>オンライン</div>
            </div>
            <button onClick={() => setOpen(false)} style={{
              border: "none", background: "rgba(255,255,255,.15)", borderRadius: 6,
              color: "#fff", cursor: "pointer", padding: "4px 8px", fontSize: 12,
            }}>✕</button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflow: "auto", padding: "14px 14px 8px" }} className="tc-scroll">
            {messages.slice(-8).map(m => (
              <div key={m.id} style={{ marginBottom: 12, display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                <div className={`tc-bubble ${m.role === "user" ? "tc-bubble-user" : "tc-bubble-ai"}`}
                  style={{ maxWidth: "85%", fontSize: 12.5, padding: "8px 12px" }}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: 12 }}>
                <div className="tc-bubble tc-bubble-ai" style={{ fontSize: 12.5, padding: "8px 12px" }}>
                  <span style={{ display: "inline-flex", gap: 3 }}>
                    {[0,1,2].map(i => <span key={i} style={{ width: 5, height: 5, borderRadius: 2.5, background: "var(--muted-2)", display: "inline-block" }} />)}
                  </span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick prompts */}
          {messages.length <= 1 && (
            <div style={{ padding: "0 10px 8px", display: "flex", flexWrap: "wrap", gap: 6 }}>
              {SUGGESTED.slice(0,3).map(s => (
                <button key={s} onClick={() => sendMessage(s)}
                  style={{
                    fontSize: 11.5, padding: "4px 10px", borderRadius: 99,
                    border: "1px solid var(--line-2)", background: "var(--bg-soft)",
                    color: "var(--ink-2)", cursor: "pointer", fontFamily: "var(--font-jp)",
                  }}>
                  {s}
                </button>
              ))}
            </div>
          )}

          <ChatInput value={input} onChange={setInput} onSend={sendMessage} loading={loading}
            placeholder="メッセージ…" />
        </div>
      )}

      <style>{`
        @keyframes tcDot {
          0%, 80%, 100% { opacity: .25; transform: scale(.8); }
          40% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  );
};

window.AIChat    = AIChat;
window.AIChatFab = AIChatFab;
