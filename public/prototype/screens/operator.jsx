// 内部運用者向けダッシュボード — interactive

const STORES = [
  { id: "lumo",  name: "Salon Lumo 表参道",     industry: "美容室",     plan: "Standard", reply: 8,  appr: 3, posts: "12/24", report: "作成中", risk: 0, score: 56, prio: "高", color: "var(--p-500)" },
  { id: "atel",  name: "atelier 25 青山",       industry: "美容室",     plan: "Pro",      reply: 2,  appr: 1, posts: "21/24", report: "完了",   risk: 0, score: 78, prio: "中", color: "var(--info)" },
  { id: "bloom", name: "Bloom Nail 銀座",       industry: "ネイル",     plan: "Light",    reply: 3,  appr: 0, posts: "6/8",   report: "完了",   risk: 0, score: 71, prio: "低", color: "#A53A78" },
  { id: "ebina", name: "EBINA SPA 自由が丘",     industry: "エステ",    plan: "Standard", reply: 0,  appr: 2, posts: "18/24", report: "確認中", risk: 1, score: 64, prio: "中", color: "#7A4FA3" },
  { id: "seita", name: "整体院 こころ・蒲田",    industry: "整体",      plan: "Light",    reply: 4,  appr: 1, posts: "5/8",   report: "未着手", risk: 0, score: 52, prio: "中", color: "#C99136" },
  { id: "omote", name: "café omote 鎌倉",       industry: "カフェ",    plan: "Pro",      reply: 1,  appr: 0, posts: "26/30", report: "完了",   risk: 0, score: 83, prio: "低", color: "#3A6EBF" },
  { id: "yukar", name: "湯島ゆかり",             industry: "観光・飲食", plan: "Pro",      reply: 0,  appr: 0, posts: "22/24", report: "完了",   risk: 0, score: 80, prio: "低", color: "#06A12C" },
  { id: "trim",  name: "TRIM dog 中目黒",        industry: "トリミング", plan: "Light",    reply: 0,  appr: 0, posts: "8/8",   report: "完了",   risk: 0, score: 74, prio: "低", color: "#3A6EBF" },
  { id: "kimi",  name: "kimono みやび 浅草",     industry: "着物レンタル", plan: "Standard", reply: 0,  appr: 0, posts: "14/18", report: "未着手", risk: 1, score: 58, prio: "高", color: "#A9762A" },
];

const OperatorDashboard = () => {
  const [activeStore, setActiveStore] = useState(null);
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    if (filter === "all") return STORES;
    if (filter === "todo") return STORES.filter(s => s.reply > 0 || s.appr > 0 || s.report !== "完了");
    if (filter === "risk") return STORES.filter(s => s.risk > 0 || s.score < 60);
    return STORES;
  }, [filter]);

  const totals = useMemo(() => ({
    reply: STORES.reduce((a, s) => a + s.reply, 0),
    appr: STORES.reduce((a, s) => a + s.appr, 0),
    rep: STORES.filter(s => s.report !== "完了").length,
    risk: STORES.filter(s => s.risk > 0).length,
    high: STORES.filter(s => s.prio === "高").length,
  }), []);

  return (
    <div style={{ display: "flex", height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)" }}>
      <Sidebar active="dash" />
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <TopBar
          sub="運用 / Dashboard"
          title="今日のダッシュボード"
          right={
            <div style={{ display: "flex", gap: 8 }}>
              <button className="tc-btn tc-btn-secondary tc-btn-sm">{I.filter} 期間: 今月</button>
              <button className="tc-btn tc-btn-secondary tc-btn-sm"
                onClick={() => exportCSV("担当店舗一覧", [
                  ["店舗名","業種","プラン","スコア","優先度","口コミ返信待ち","承認待ち"],
                  ...STORES.map(s => [s.name,s.industry,s.plan,s.score,s.prio,s.reply,s.appr])
                ])}>
                {I.download} CSV
              </button>
              <button className="tc-btn tc-btn-primary tc-btn-sm" onClick={() => window.__openOnboarding?.()}>{I.plus} 店舗追加</button>
            </div>
          }
        />
        <div className="tc-scroll" style={{ flex: 1, overflow: "auto", padding: 24 }}>
          <div style={{ fontSize: 13, color: "var(--ink-2)", marginBottom: 14 }}>
            おはようございます、佐藤さん。<b>本日のタスクキューは {totals.reply + totals.appr + totals.rep + totals.high} 件</b>です。
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 18 }}>
            <KpiCard label="口コミ返信待ち" value={totals.reply} unit="件"
              sub="うち低評価 4件"
              hint={<div style={{ marginTop: 8 }}><Spark data={[4,3,5,7,9,12,18]} w={150} h={20} /></div>} />
            <KpiCard label="顧客承認待ち" value={totals.appr} unit="件"
              sub="48時間以内 5件"
              hint={<div style={{ marginTop: 8 }}><Spark data={[2,3,5,4,6,5,7]} w={150} h={20} /></div>} />
            <KpiCard label="月次レポート未作成" value={totals.rep} unit="店舗"
              sub="締切まで 6日"
              hint={<div style={{ marginTop: 8, height: 20, display: "flex", gap: 3, alignItems: "flex-end" }}>
                {[8,7,6,5,4,4,4].map((v,i) => <span key={i} style={{ width: 18, height: `${v*2.4}px`, background: "var(--p-200)", borderRadius: 2 }} />)}
              </div>} />
            <KpiCard label="情報更新リスク" value={totals.risk} unit="件" deltaTone="risk"
              sub="営業時間/メニュー差分"
              hint={<div style={{ marginTop: 8, fontSize: 11, color: "var(--risk)", fontWeight: 600 }}>● 要確認 2店舗</div>} />
            <KpiCard label="高優先タスク" value={5} unit="件"
              sub="低評価対応・期限超過"
              hint={<div style={{ marginTop: 8, fontSize: 11, color: "var(--warn)", fontWeight: 600 }}>● 期限24時間以内 2件</div>} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16 }}>
            {/* Store list */}
            <div className="tc-card" style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>担当店舗</div>
                <span style={{ fontSize: 12, color: "var(--muted)" }}>9 stores</span>
                <div style={{ marginLeft: "auto", display: "flex", gap: 4, padding: 3, background: "var(--bg-soft)", borderRadius: 8 }}>
                  {[
                    ["all", "全店舗"],
                    ["todo", "対応必要"],
                    ["risk", "リスクあり"],
                  ].map(([k, l]) => (
                    <button key={k} onClick={() => setFilter(k)} style={{
                      padding: "5px 12px", border: "none",
                      background: filter === k ? "var(--surface)" : "transparent",
                      boxShadow: filter === k ? "var(--sh-1)" : "none",
                      borderRadius: 6, fontSize: 12, fontWeight: 600,
                      color: filter === k ? "var(--ink)" : "var(--muted)",
                      cursor: "pointer",
                    }}>{l}</button>
                  ))}
                </div>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
                <thead>
                  <tr style={{ color: "var(--muted)", fontSize: 11, textAlign: "left", background: "var(--surface-2)" }}>
                    <th style={hCell}>店舗</th>
                    <th style={hCell}>業種</th>
                    <th style={hCell}>プラン</th>
                    <th style={{ ...hCell, textAlign: "right" }}>口コミ返信</th>
                    <th style={{ ...hCell, textAlign: "right" }}>承認待ち</th>
                    <th style={{ ...hCell, textAlign: "right" }}>投稿</th>
                    <th style={{ ...hCell, textAlign: "center" }}>レポート</th>
                    <th style={{ ...hCell, textAlign: "right" }}>スコア</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(s => (
                    <tr key={s.id} onClick={() => setActiveStore(s.id === activeStore ? null : s.id)}
                      style={{
                        borderTop: "1px solid var(--line)",
                        background: activeStore === s.id ? "var(--p-50)" : "transparent",
                        cursor: "pointer",
                      }}>
                      <td style={{ ...rCell, fontWeight: 600 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{ width: 6, height: 28, borderRadius: 2, background: s.color, flex: "0 0 auto" }} />
                          <div style={{ minWidth: 0 }}>
                            <div style={{ color: "var(--ink)" }}>{s.name}</div>
                            <div style={{ fontSize: 10.5, color: "var(--muted)", fontWeight: 500 }}>担当: 佐藤 / 田島</div>
                          </div>
                          {s.risk > 0 && <span className="tc-risk-chip">要確認</span>}
                        </div>
                      </td>
                      <td style={{ ...rCell, color: "var(--ink-2)" }}>{s.industry}</td>
                      <td style={rCell}>
                        <span className={`tc-badge tc-badge-${s.plan === "Pro" ? "ok" : "mute"}`}>{s.plan}</span>
                      </td>
                      <td className="tc-num" style={{ ...rCell, textAlign: "right",
                        color: s.reply > 5 ? "var(--risk)" : s.reply > 0 ? "var(--warn)" : "var(--muted)",
                        fontWeight: s.reply > 0 ? 700 : 500 }}>
                        {s.reply > 0 ? `${s.reply} 件` : "—"}
                      </td>
                      <td className="tc-num" style={{ ...rCell, textAlign: "right",
                        color: s.appr > 0 ? "var(--warn)" : "var(--muted)",
                        fontWeight: s.appr > 0 ? 700 : 500 }}>
                        {s.appr > 0 ? `${s.appr} 件` : "—"}
                      </td>
                      <td className="tc-num" style={{ ...rCell, textAlign: "right" }}>
                        {s.posts}
                      </td>
                      <td style={{ ...rCell, textAlign: "center" }}>
                        <ReportBadge state={s.report} />
                      </td>
                      <td style={{ ...rCell, textAlign: "right" }}>
                        <span className="tc-num" style={{ fontWeight: 700, color: s.score >= 70 ? "var(--p-600)" : s.score >= 60 ? "var(--ink-2)" : "var(--risk)" }}>
                          {s.score}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Sidebar tasks */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="tc-card" style={{ padding: 18 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>次にやるべき作業</div>
                  <span style={{ fontSize: 11, color: "var(--muted)" }}>優先度順</span>
                </div>
                {[
                  { p: "high", t: "Salon Lumo の低評価3件への返信案を修正", who: "口コミ", when: "1時間以内", risk: true },
                  { p: "high", t: "kimono みやび の営業時間差分を確認", who: "情報更新", when: "本日中", risk: true },
                  { p: "med",  t: "EBINA SPA の月次レポート最終確認", who: "レポート", when: "本日中" },
                  { p: "med",  t: "整体院こころ の投稿案ストック追加（残3本）", who: "投稿", when: "明日まで" },
                  { p: "low",  t: "Salon Lumo オーナーへ承認リマインド", who: "顧客対応", when: "今週中" },
                ].map((tk, i) => (
                  <div key={i} style={{
                    padding: "12px 0", borderTop: i ? "1px dashed var(--line-2)" : "none",
                    display: "flex", gap: 10,
                  }}>
                    <span style={{
                      flex: "0 0 auto", width: 8, height: 8, borderRadius: "50%", marginTop: 6,
                      background: tk.p === "high" ? "#C8634F" : tk.p === "med" ? "#C99136" : "var(--muted-2)",
                    }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 600, lineHeight: 1.5 }}>{tk.t}</div>
                      <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 3, display: "flex", gap: 8, alignItems: "center" }}>
                        <span>{tk.who}</span>
                        <span>·</span>
                        <span>{tk.when}</span>
                        {tk.risk && <span className="tc-risk-chip" style={{ marginLeft: "auto" }}>要確認</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="tc-card" style={{ padding: 18 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>リスクアラート</div>
                <RiskRow store="kimono みやび 浅草" msg="営業時間がGoogleとInstagramで不一致" sev="high" />
                <RiskRow store="EBINA SPA"          msg="価格表記に「効果保証」表現を検出" sev="high" risk />
                <RiskRow store="Salon Lumo"         msg="低評価レビューが今週3件集中"     sev="med" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const hCell = { padding: "10px 12px", fontWeight: 600, fontSize: 11, letterSpacing: ".04em" };
const rCell = { padding: "12px 12px", verticalAlign: "middle" };

const ReportBadge = ({ state }) => {
  const map = {
    "完了":   ["ok",   "完了"],
    "確認中": ["info", "確認中"],
    "作成中": ["warn", "作成中"],
    "未着手": ["mute", "未着手"],
  };
  const [tone, label] = map[state];
  return <span className={`tc-badge tc-badge-${tone}`}>{label}</span>;
};

const RiskRow = ({ store, msg, sev, risk }) => (
  <div style={{ padding: "10px 0", borderTop: "1px dashed var(--line-2)", display: "flex", gap: 10 }}>
    <span style={{
      flex: "0 0 auto", color: sev === "high" ? "#C8634F" : "#C99136", marginTop: 1,
    }}>{I.warn}</span>
    <div>
      <div style={{ fontSize: 12, fontWeight: 700 }}>{store}</div>
      <div style={{ fontSize: 11.5, color: "var(--ink-2)", marginTop: 2, lineHeight: 1.5 }}>{msg}</div>
      {risk && <span className="tc-risk-chip" style={{ marginTop: 6 }}>要確認</span>}
    </div>
  </div>
);

window.OperatorDashboard = OperatorDashboard;
