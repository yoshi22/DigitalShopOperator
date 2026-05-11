// extras.jsx — 追加PC画面: StoresListView, ApprovalQueueView, CompetitorsView, SettingsView, OwnerPCDashboard

/* ============================================================
   1. StoresListView — 店舗一覧
   ============================================================ */
const STORES_DATA = [
  { id: 1, name: "Salon Lumo 表参道", type: "美容室",        plan: "Standard", score: 56, tasks: 8,  pending: 3, risk: 1, rep: "佐藤由香" },
  { id: 2, name: "Bloom Nail 渋谷",   type: "ネイルサロン",  plan: "Light",    score: 74, tasks: 3,  pending: 0, risk: 0, rep: "田島涼" },
  { id: 3, name: "EBINA SPA 銀座",    type: "エステ",        plan: "Standard", score: 68, tasks: 5,  pending: 2, risk: 0, rep: "中野めぐみ" },
  { id: 4, name: "atelier 25 表参道", type: "美容室",        plan: "Pro",      score: 82, tasks: 10, pending: 1, risk: 0, rep: "佐藤由香" },
  { id: 5, name: "café omote",        type: "カフェ",        plan: "Light",    score: 61, tasks: 4,  pending: 4, risk: 2, rep: "田島涼" },
  { id: 6, name: "湯島ゆかり",         type: "体験型店舗",   plan: "Standard", score: 71, tasks: 6,  pending: 1, risk: 0, rep: "中野めぐみ" },
  { id: 7, name: "Trim & Trim 吉祥寺", type: "トリミング",   plan: "Light",    score: 58, tasks: 3,  pending: 0, risk: 1, rep: "田島涼" },
  { id: 8, name: "Body Lab 新宿",     type: "パーソナルジム", plan: "Standard", score: 77, tasks: 7,  pending: 2, risk: 0, rep: "佐藤由香" },
];

const StoresListView = () => {
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState("all");

  const data = STORES_DATA.filter(s =>
    (planFilter === "all" || s.plan === planFilter) &&
    (search === "" || s.name.includes(search) || s.type.includes(search))
  );

  return (
    <div style={{ display: "flex", height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)" }}>
      <Sidebar active="stores" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar sub="Stores" title="店舗一覧"
          right={
            <div style={{ display: "flex", gap: 8 }}>
              <button className="tc-btn tc-btn-secondary tc-btn-sm"
                onClick={() => exportCSV("店舗一覧", [
                  ["店舗名","業種","プラン","スコア","担当","承認待ち","リスク"],
                  ...STORES_DATA.map(s => [s.name,s.type,s.plan,s.score,s.rep,s.pending,s.risk > 0 ? "あり" : "なし"])
                ])}>
                {I.download} CSV
              </button>
              <button className="tc-btn tc-btn-primary tc-btn-sm" onClick={() => window.__openOnboarding?.()}>{I.plus} 新規店舗を追加</button>
            </div>
          }
        />
        <div className="tc-scroll" style={{ flex: 1, padding: 24, overflow: "auto" }}>
          {/* Stat cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
            <KpiCard label="管理店舗数" value="8" unit="店舗" delta="今月+1" />
            <KpiCard label="承認待ち合計" value="13" unit="件" deltaTone="warn" delta="要対応" />
            <KpiCard label="リスクアラート" value="4" unit="件" deltaTone="risk" />
            <KpiCard label="今月レポート未送付" value="2" unit="店舗" deltaTone="warn" />
          </div>

          {/* Filters */}
          <div style={{ display: "flex", gap: 10, marginBottom: 16, alignItems: "center" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 8,
              background: "var(--surface)", border: "1px solid var(--line)",
              borderRadius: 8, padding: "7px 12px", flex: "0 0 260px",
            }}>
              {I.search}
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="店舗名・業種で検索" style={{
                border: "none", outline: "none", fontSize: 13, flex: 1,
                background: "transparent", fontFamily: "var(--font-jp)",
              }} />
            </div>
            {["all", "Light", "Standard", "Pro"].map(p => (
              <button key={p} onClick={() => setPlanFilter(p)} className={`tc-btn tc-btn-${planFilter === p ? "secondary" : "ghost"} tc-btn-sm`}>
                {p === "all" ? "すべて" : p}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="tc-card" style={{ overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: "2px solid var(--line)", background: "var(--surface-2)" }}>
                  {["店舗名", "業種", "プラン", "スコア", "今月タスク", "承認待ち", "リスク", "担当"].map(h => (
                    <th key={h} style={{ padding: "12px 16px", fontWeight: 700, fontSize: 11.5, color: "var(--muted)", textAlign: "left", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((s, i) => (
                  <tr key={s.id} style={{ borderBottom: "1px solid var(--line)", transition: "background .1s", cursor: "pointer" }}
                    onMouseEnter={e => e.currentTarget.style.background = "var(--bg-soft)"}
                    onMouseLeave={e => e.currentTarget.style.background = ""}>
                    <td style={{ padding: "12px 16px", fontWeight: 600 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: 8,
                          background: "linear-gradient(135deg, var(--p-100), var(--p-200))",
                          display: "grid", placeItems: "center", color: "var(--p-700)", flexShrink: 0,
                        }}>{React.cloneElement(I.scissors, { size: 15, sw: 1.5 })}</div>
                        {s.name}
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px", color: "var(--ink-2)" }}>{s.type}</td>
                    <td style={{ padding: "12px 16px" }}>
                      <span className={`tc-badge tc-badge-${s.plan === "Pro" ? "ok" : s.plan === "Standard" ? "info" : "mute"}`}>{s.plan}</span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="tc-meter" style={{ width: 60 }}><span style={{ width: `${s.score}%` }} /></div>
                        <span className="tc-num" style={{ fontWeight: 700, fontSize: 13 }}>{s.score}</span>
                      </div>
                    </td>
                    <td className="tc-num" style={{ padding: "12px 16px", fontWeight: 600 }}>{s.tasks}件</td>
                    <td style={{ padding: "12px 16px" }}>
                      {s.pending > 0
                        ? <span className="tc-badge tc-badge-warn">{s.pending}件</span>
                        : <span style={{ fontSize: 11.5, color: "var(--muted)" }}>なし</span>}
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      {s.risk > 0
                        ? <span className="tc-risk-chip">{s.risk}件</span>
                        : <span style={{ fontSize: 11.5, color: "var(--muted)" }}>—</span>}
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <div className="tc-avatar" style={{ display: "inline-flex", width: 26, height: 26, fontSize: 10 }}>
                        {s.rep.slice(0, 1)}
                      </div>
                      <span style={{ marginLeft: 8, fontSize: 12, color: "var(--ink-2)" }}>{s.rep}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   2. ApprovalQueueView — 承認待ちキュー (PC)
   ============================================================ */
const APPR_QUEUE = [
  { id: "q1", store: "Salon Lumo 表参道", ch: "insta",  type: "投稿案",         t: "スタイリスト紹介 / KENTA",       date: "5/14", risk: false },
  { id: "q2", store: "Salon Lumo 表参道", ch: "google", type: "口コミ返信案",    t: "低評価への返信 (★2)",             date: "5/12", risk: true },
  { id: "q3", store: "Salon Lumo 表参道", ch: "line",   type: "キャンペーン",    t: "雨の日 当日予約20%OFF",           date: "5/17", risk: true },
  { id: "q4", store: "Bloom Nail 渋谷",  ch: "google", type: "口コミ返信案",    t: "⭐️5 田中様への返信",              date: "5/10", risk: false },
  { id: "q5", store: "EBINA SPA 銀座",   ch: "insta",  type: "投稿案",         t: "5月限定 アロマオイルトリートメント", date: "5/13", risk: false },
  { id: "q6", store: "café omote",       ch: "google", type: "メニュー更新",    t: "夏メニュー追加（コールドブリュー）", date: "5/11", risk: true },
  { id: "q7", store: "café omote",       ch: "line",   type: "キャンペーン",    t: "テラス席オープンキャンペーン",       date: "5/15", risk: true },
  { id: "q8", store: "Body Lab 新宿",    ch: "insta",  type: "投稿案",         t: "トレーナー紹介 vol.2",             date: "5/16", risk: false },
];

const ApprovalQueueView = () => {
  const [approved, setApproved] = useLocalState("dso:queue-approved", []);
  const [selected, setSelected] = useState("q2");
  const [chFilter, setChFilter] = useState("all");

  const pending = APPR_QUEUE.filter(q => !approved.includes(q.id) && (chFilter === "all" || q.ch === chFilter));
  const sel = APPR_QUEUE.find(q => q.id === selected);

  const approve = (id) => setApproved(prev => [...prev, id]);

  return (
    <div style={{ display: "flex", height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)" }}>
      <Sidebar active="appr" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar sub="Approvals" title="承認待ちキュー"
          right={
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: 12.5, color: "var(--muted)" }}>残り <b style={{ color: "var(--warn)" }}>{pending.length}</b> 件</span>
              <button className="tc-btn tc-btn-secondary tc-btn-sm">一括承認</button>
            </div>
          }
        />
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* List */}
          <div style={{
            width: 340, flex: "0 0 340px", borderRight: "1px solid var(--line)",
            background: "var(--surface)", display: "flex", flexDirection: "column",
          }}>
            <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--line)", display: "flex", gap: 6 }}>
              {["all", "google", "insta", "line"].map(c => (
                <button key={c} onClick={() => setChFilter(c)} className={`tc-btn tc-btn-${chFilter === c ? "secondary" : "ghost"} tc-btn-xs`}>
                  {c === "all" ? "すべて" : c === "google" ? "Google" : c === "insta" ? "Instagram" : "LINE"}
                </button>
              ))}
            </div>
            <div className="tc-scroll" style={{ flex: 1, overflow: "auto" }}>
              {pending.map(q => (
                <button key={q.id} onClick={() => setSelected(q.id)} style={{
                  display: "block", width: "100%", textAlign: "left",
                  padding: "12px 16px", border: "none",
                  background: selected === q.id ? "var(--p-50)" : "transparent",
                  borderLeft: selected === q.id ? "3px solid var(--p-500)" : "3px solid transparent",
                  borderBottom: "1px solid var(--line)", cursor: "pointer",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    <ChannelChip id={q.ch} size="sm" />
                    {q.risk && <span className="tc-risk-chip">要確認</span>}
                    <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--muted)" }}>{q.date}</span>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 2 }}>{q.store}</div>
                  <div style={{ fontSize: 12.5, color: "var(--ink-2)" }}>{q.t}</div>
                </button>
              ))}
              {pending.length === 0 && (
                <div style={{ padding: 32, textAlign: "center", color: "var(--muted)", fontSize: 13 }}>
                  {React.cloneElement(I.check, { size: 28, sw: 1.5 })}<br />
                  <span style={{ display: "block", marginTop: 12 }}>すべて承認済みです</span>
                </div>
              )}
            </div>
          </div>

          {/* Preview */}
          <div className="tc-scroll" style={{ flex: 1, padding: 28, overflow: "auto", background: "var(--surface-2)" }}>
            {sel && !approved.includes(sel.id) ? (
              <div style={{ maxWidth: 720, margin: "0 auto" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                  <ChannelChip id={sel.ch} />
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{sel.t}</div>
                  {sel.risk && <span className="tc-risk-chip">要確認</span>}
                </div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 16 }}>店舗: {sel.store} · {sel.type} · {sel.date}</div>

                {sel.risk && (
                  <div style={{
                    padding: "14px 16px", marginBottom: 16,
                    background: "#FFF6F2", border: "1px solid #F2C9BE", borderRadius: 12,
                    display: "flex", gap: 10, alignItems: "flex-start",
                  }}>
                    <span style={{ color: "#C45B4A", flex: "0 0 auto", marginTop: 2 }}>{I.warn}</span>
                    <div style={{ fontSize: 12.5, color: "#7A2A1F", lineHeight: 1.7 }}>
                      <b>要確認：</b>価格・施術効果・クレーム・個人情報・医療/美容表現は必ずオーナー確認の上で公開してください。
                    </div>
                  </div>
                )}

                <div className="tc-card" style={{ padding: 22, marginBottom: 14 }}>
                  <ImgPh label="コンテンツプレビュー" h={180} />
                  <div style={{ marginTop: 16, padding: 14, background: "var(--p-50)", borderRadius: 10, border: "1px dashed var(--p-200)", fontSize: 13.5, lineHeight: 1.85, color: "var(--ink-2)" }}>
                    「{sel.t}」の内容をここに表示します。承認するとそのまま {sel.date} に公開/送信されます。
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                  <button className="tc-btn tc-btn-secondary">修正を依頼</button>
                  <button className="tc-btn tc-btn-primary" onClick={() => approve(sel.id)}>
                    {I.check} 承認する {I.arrowR}
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", color: "var(--muted)", gap: 12 }}>
                {approved.includes(sel?.id)
                  ? <><span className="tc-badge tc-badge-ok" style={{ fontSize: 14, padding: "8px 16px" }}>承認済み</span><div style={{ fontSize: 13 }}>この項目は承認されました</div></>
                  : <><span style={{ color: "var(--muted-2)" }}>{React.cloneElement(I.doc, { size: 40, sw: 1 })}</span><div style={{ fontSize: 13 }}>左のリストから確認するアイテムを選択してください</div></>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   3. CompetitorsView — 競合分析
   ============================================================ */
const CompetitorsView = () => {
  const [store, setStore] = useState("Salon Lumo 表参道");

  const rows = [
    { name: "Salon Lumo 表参道", rating: 4.6, reviews: 287, posts: 0,  photos: 18, replyRate: 42, self: true  },
    { name: "hair studio A",     rating: 4.7, reviews: 412, posts: 12, photos: 34, replyRate: 88, self: false },
    { name: "omotesando beauty B", rating: 4.5, reviews: 198, posts: 8,  photos: 22, replyRate: 65, self: false },
    { name: "atelier hair C",    rating: 4.4, reviews: 156, posts: 6,  photos: 19, replyRate: 72, self: false },
  ];

  return (
    <div style={{ display: "flex", height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)" }}>
      <Sidebar active="comp" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar sub="Competitors" title="競合分析"
          right={
            <div style={{ display: "flex", gap: 8 }}>
              <button className="tc-btn tc-btn-secondary tc-btn-sm">Salon Lumo 表参道 ▾</button>
              <button className="tc-btn tc-btn-secondary tc-btn-sm">{I.plus} 競合を追加</button>
            </div>
          }
        />
        <div className="tc-scroll" style={{ flex: 1, padding: 24, overflow: "auto" }}>
          {/* KPIs */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
            {[
              { label: "競合内順位",   value: "3/4位",  delta: "投稿数が最下位",   tone: "risk" },
              { label: "評価差",       value: "+0.1",   delta: "競合最高 4.7",     tone: "warn" },
              { label: "投稿頻度差",   value: "-8.7本", delta: "競合平均 8.7本/月", tone: "risk" },
              { label: "返信率差",     value: "-33%",   delta: "競合最高 88%",     tone: "risk" },
            ].map((k, i) => (
              <div key={i} className="tc-card" style={{ padding: 16 }}>
                <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500 }}>{k.label}</div>
                <div className="tc-num" style={{ fontSize: 24, fontWeight: 800, marginTop: 6, color: k.tone === "risk" ? "var(--risk)" : "var(--warn)" }}>{k.value}</div>
                <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>{k.delta}</div>
              </div>
            ))}
          </div>

          {/* Comparison table */}
          <div className="tc-card" style={{ marginBottom: 16, overflow: "hidden" }}>
            <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--line)", fontSize: 14, fontWeight: 700 }}>店舗比較</div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "var(--surface-2)", borderBottom: "1px solid var(--line)" }}>
                  {["店舗", "評価", "口コミ数", "投稿/月", "写真枚数", "返信率"].map(h => (
                    <th key={h} style={{ padding: "10px 18px", fontWeight: 700, fontSize: 11.5, color: "var(--muted)", textAlign: "left" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid var(--line)", background: r.self ? "var(--p-50)" : "transparent" }}>
                    <td style={{ padding: "12px 18px", fontWeight: r.self ? 700 : 500, color: r.self ? "var(--p-700)" : "var(--ink)" }}>
                      {r.name}{r.self ? " （自店舗）" : ""}
                    </td>
                    <td style={{ padding: "12px 18px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <Stars value={Math.floor(r.rating)} size={12} />
                        <span className="tc-num" style={{ fontWeight: 700 }}>{r.rating}</span>
                      </div>
                    </td>
                    <td className="tc-num" style={{ padding: "12px 18px" }}>{r.reviews}</td>
                    <td style={{ padding: "12px 18px" }}>
                      <span className="tc-num" style={{ fontWeight: 700, color: r.self && r.posts === 0 ? "var(--risk)" : "var(--ink)" }}>
                        {r.posts}本
                      </span>
                    </td>
                    <td className="tc-num" style={{ padding: "12px 18px" }}>{r.photos}</td>
                    <td style={{ padding: "12px 18px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="tc-meter" style={{ width: 56 }}><span style={{ width: `${r.replyRate}%`, background: r.replyRate >= 70 ? "var(--p-500)" : r.replyRate >= 50 ? "#C99136" : "#C8634F" }} /></div>
                        <span className="tc-num">{r.replyRate}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Improvement plan */}
          <div className="tc-card" style={{ padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>競合に対する改善アクション</div>
            <div style={{ display: "grid", gap: 10 }}>
              {[
                { priority: "高", t: "Google投稿を週1本ペースで開始", detail: "競合平均の8.7本/月に追いつくため、Google投稿を週1本（月4本）から始める。", ch: "google" },
                { priority: "高", t: "口コミ返信漏れを2週間で解消",   detail: "現在の42%から80%以上へ。返信待ち18件を優先的に対応する。", ch: "google" },
                { priority: "中", t: "店内・スタイリスト写真を5枚追加", detail: "直近6ヶ月で写真更新なし。競合は平均22枚以上保有。", ch: "insta" },
              ].map((a, i) => (
                <div key={i} style={{ padding: "12px 16px", borderRadius: 10, background: "var(--surface-2)", border: "1px solid var(--line)", display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <span className={`tc-badge tc-badge-${a.priority === "高" ? "risk" : "warn"}`} style={{ flexShrink: 0, marginTop: 2 }}>{a.priority}</span>
                  <ChannelChip id={a.ch} size="sm" />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{a.t}</div>
                    <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.65, marginTop: 4 }}>{a.detail}</div>
                  </div>
                  <button className="tc-btn tc-btn-secondary tc-btn-xs" style={{ flexShrink: 0 }}>施策を追加</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   4. SettingsView — 設定
   ============================================================ */
const SettingsView = () => {
  const [tab, setTab] = useState("profile");
  const tabs = [
    ["profile", "プロフィール"],
    ["notify",  "通知設定"],
    ["ng",      "NGワード"],
    ["api",     "API連携"],
    ["billing", "契約・解約"],
    ["audit",   "監査ログ"],
  ];

  return (
    <div style={{ display: "flex", height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)" }}>
      <Sidebar active="set" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar sub="Settings" title="設定" />
        <div className="tc-scroll" style={{ flex: 1, padding: 32, overflow: "auto" }}>
          <div style={{ maxWidth: 820, margin: "0 auto" }}>
            {/* Tab bar */}
            <div className="tc-tabs" style={{ marginBottom: 28 }}>
              {tabs.map(([k, l]) => (
                <button key={k} onClick={() => setTab(k)} className={`tc-tab ${tab === k ? "active" : ""}`}
                  style={{ background: "none", border: "none" }}>{l}</button>
              ))}
            </div>

            {tab === "profile" && (
              <div style={{ display: "grid", gap: 14 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>アカウント情報</div>
                {[
                  ["会社名",       "株式会社 Digital Tencho"],
                  ["担当者名",     "佐藤 由香"],
                  ["メールアドレス", "sato@digital-tencho.jp"],
                  ["電話番号",     "03-XXXX-XXXX"],
                ].map(([l, v], i) => (
                  <div key={i} className="tc-card-flat" style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ width: 160, fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{l}</div>
                    <div style={{ flex: 1, fontSize: 13.5 }}>{v}</div>
                    <button className="tc-btn tc-btn-ghost tc-btn-xs">{I.edit} 編集</button>
                  </div>
                ))}
                <div style={{ marginTop: 8 }}>
                  <button className="tc-btn tc-btn-secondary tc-btn-sm">パスワードを変更</button>
                </div>
              </div>
            )}

            {tab === "notify" && (
              <div style={{ display: "grid", gap: 12 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>通知設定</div>
                {[
                  ["承認待ちが発生したとき",         true],
                  ["口コミ返信漏れが3日以上のとき",  true],
                  ["月次レポートが完成したとき",       true],
                  ["リスクアラートが検出されたとき",    true],
                  ["競合に大きな変化があったとき",      false],
                ].map(([label, defaultOn], i) => {
                  const [on, setOn] = useState(defaultOn);
                  return (
                    <div key={i} className="tc-card-flat" style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 16 }}>
                      <div style={{ flex: 1, fontSize: 13 }}>{label}</div>
                      <button onClick={() => setOn(!on)} style={{
                        width: 44, height: 26, borderRadius: 13, border: "none", cursor: "pointer",
                        background: on ? "var(--p-500)" : "var(--line-2)",
                        position: "relative", transition: "background .2s",
                      }}>
                        <span style={{
                          position: "absolute", top: 3, left: on ? 20 : 3,
                          width: 20, height: 20, borderRadius: 10,
                          background: "#fff", transition: "left .2s",
                          boxShadow: "0 1px 3px rgba(0,0,0,.2)",
                        }} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {tab === "ng" && (
              <div style={{ display: "grid", gap: 12 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>NGワード設定</div>
                <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.7, marginBottom: 8 }}>
                  AI返信案・投稿案に含めてはいけない表現を登録してください。薬機法・景表法に関わる表現は自動でチェックされます。
                </div>
                {["最高の仕上がり", "絶対に治る", "効果保証", "〇〇より安い"].map((w, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 8 }}>
                    <span className="tc-risk-chip">{w}</span>
                    <button className="tc-btn tc-btn-ghost tc-btn-xs" style={{ marginLeft: "auto" }}>削除</button>
                  </div>
                ))}
                <button className="tc-btn tc-btn-secondary tc-btn-sm" style={{ width: "max-content" }}>{I.plus} NGワードを追加</button>
              </div>
            )}

            {tab === "api" && (
              <div style={{ display: "grid", gap: 12 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>API連携</div>
                {[
                  { name: "Google Business Profile", status: "接続済み", icon: I.google },
                  { name: "Instagram (Meta API)",    status: "接続済み", icon: I.insta },
                  { name: "LINE Official Account",   status: "未接続",   icon: I.line },
                ].map((a, i) => (
                  <div key={i} className="tc-card-flat" style={{ padding: "16px 18px", display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ width: 20, height: 20 }}>{a.icon}</span>
                    <div style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{a.name}</div>
                    <span className={`tc-badge tc-badge-${a.status === "接続済み" ? "ok" : "warn"}`}>{a.status}</span>
                    {a.status === "未接続" && <button className="tc-btn tc-btn-primary tc-btn-xs">接続する</button>}
                  </div>
                ))}
              </div>
            )}

            {tab === "billing" && (
              <div style={{ display: "grid", gap: 14 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>契約情報</div>
                {[
                  ["現在のプラン", "Standard — ¥58,000/月"],
                  ["次回更新日",   "2026年6月1日"],
                  ["お支払い方法", "クレジットカード (VISA ****-4242)"],
                  ["請求先",       "株式会社 Digital Tencho"],
                ].map(([l, v], i) => (
                  <div key={i} className="tc-card-flat" style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ width: 160, fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{l}</div>
                    <div style={{ flex: 1, fontSize: 13.5 }}>{v}</div>
                  </div>
                ))}
                <div style={{ marginTop: 20, padding: "16px 18px", background: "var(--risk-bg)", borderRadius: 12, border: "1px solid #ECC5BF" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "var(--risk)", marginBottom: 6 }}>解約について</div>
                  <div style={{ fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.7 }}>
                    解約は次回更新日の1ヶ月前までにお申し込みください。解約後もデータは90日間保持されます。
                  </div>
                  <button className="tc-btn tc-btn-sm" style={{ marginTop: 12, background: "transparent", color: "var(--risk)", border: "1px solid #ECC5BF" }}
                    onClick={() => window.__setScreen?.("plan")}>
                    プラン管理・解約申請
                  </button>
                </div>
              </div>
            )}

            {tab === "audit" && (
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>操作ログ（直近）</div>
                <div style={{ fontSize: 12.5, color: "var(--ink-2)", marginBottom: 16 }}>
                  詳細な監査ログはサイドバー「監査ログ」から確認できます。
                </div>
                <button className="tc-btn tc-btn-secondary tc-btn-sm"
                  onClick={() => window.__setScreen?.("audit")}>
                  {I.history} 監査ログを開く
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   5. OwnerPCDashboard — 店舗オーナー向け PC ダッシュボード
   ============================================================ */
const OwnerPCDashboard = () => {
  const [approvedIds, setApprovedIds] = useLocalState("dso:owner-approved", []);

  const tasks = [
    { id: "t1", ch: "insta",  t: "スタイリスト紹介 / KENTA を確認",  due: "本日",   risk: false },
    { id: "t2", ch: "google", t: "低評価返信案 (★2) を確認",         due: "本日",   risk: true  },
    { id: "t3", ch: "line",   t: "雨の日キャンペーン条件を確認",       due: "明日",   risk: true  },
  ];
  const pending = tasks.filter(t => !approvedIds.includes(t.id));

  return (
    <div style={{ background: "var(--bg)", minHeight: "100%", fontFamily: "var(--font-jp)", padding: 0 }}>
      {/* Header */}
      <div style={{ background: "var(--surface)", borderBottom: "1px solid var(--line)", padding: "16px 40px", display: "flex", alignItems: "center", gap: 16 }}>
        <span className="tc-logo-mark" style={{ width: 30, height: 30 }}></span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11.5, color: "var(--muted)", fontWeight: 600 }}>店舗オーナー様</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>Salon Lumo 表参道</div>
        </div>
        <button className="tc-btn tc-btn-ghost tc-btn-sm">{I.bell}</button>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 1100, margin: "0 auto" }}>
        {/* KPI Row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
          {[
            { label: "Googleマップ閲覧",  value: "2,847", delta: "+18%",  deltaTone: "ok" },
            { label: "経路検索",          value: "412",   delta: "+12%",  deltaTone: "ok" },
            { label: "新規口コミ",         value: "6",     delta: "+6件",  deltaTone: "ok" },
            { label: "口コミ返信率",       value: "42%",   delta: "要改善", deltaTone: "risk" },
          ].map((k, i) => <KpiCard key={i} {...k} />)}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 20 }}>
          {/* Left: 承認待ち */}
          <div>
            <div className="tc-card" style={{ padding: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>本日確認が必要な項目</div>
                {pending.length > 0
                  ? <span className="tc-badge tc-badge-warn">{pending.length}件</span>
                  : <span className="tc-badge tc-badge-ok">完了</span>}
                <span style={{ fontSize: 12, color: "var(--muted)", marginLeft: "auto" }}>※ 承認後に公開されます</span>
              </div>
              {pending.length === 0 ? (
                <div style={{ textAlign: "center", padding: "24px 0", color: "var(--muted)" }}>
                  {React.cloneElement(I.check, { size: 28, sw: 1.5 })}
                  <div style={{ marginTop: 10, fontSize: 13 }}>本日の確認はすべて完了しています</div>
                </div>
              ) : pending.map((t, i) => (
                <div key={t.id} style={{
                  padding: "14px 16px", marginBottom: 10, borderRadius: 12,
                  background: t.risk ? "#FFF6F2" : "var(--surface-2)",
                  border: `1px solid ${t.risk ? "#F2C9BE" : "var(--line)"}`,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <ChannelChip id={t.ch} size="sm" />
                    <span style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>{t.due}</span>
                    {t.risk && <span className="tc-risk-chip" style={{ marginLeft: "auto" }}>要確認</span>}
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 12 }}>{t.t}</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="tc-btn tc-btn-secondary tc-btn-sm" style={{ flex: 1, justifyContent: "center" }}>修正を依頼</button>
                    <button className="tc-btn tc-btn-primary tc-btn-sm" style={{ flex: 1, justifyContent: "center" }}
                      onClick={() => setApprovedIds(prev => [...prev, t.id])}>
                      {I.check} 承認する
                    </button>
                  </div>
                </div>
              ))}
              {pending.length > 0 && (
                <div style={{ marginTop: 8, padding: "10px 14px", background: "var(--warn-bg)", borderRadius: 8, border: "1px solid #EBD9A7", fontSize: 12, color: "#5C4111" }}>
                  ⚠️ 価格・営業時間・割引条件が含まれる場合は必ずご確認ください。
                </div>
              )}
            </div>

            {/* Monthly report summary */}
            <div className="tc-card" style={{ padding: 22, marginTop: 16 }}>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>2026年4月 月次レポート</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                {[["マップ閲覧", "2,847", "+18%"],["経路検索","412","+12%"],["電話クリック","89","+9%"],["新規口コミ","6","+6件"]].map(([l,v,d])=>(
                  <div key={l} style={{ background:"var(--surface-2)", borderRadius:8, padding:"10px 12px", border:"1px solid var(--line)" }}>
                    <div style={{ fontSize:10.5, color:"var(--muted)", fontWeight:600 }}>{l}</div>
                    <div style={{ display:"flex", alignItems:"baseline", gap:4, marginTop:2 }}>
                      <span className="tc-num" style={{ fontSize:18, fontWeight:700 }}>{v}</span>
                      <span style={{ fontSize:10.5, color:"var(--p-600)", fontWeight:700 }}>{d}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="tc-btn tc-btn-secondary tc-btn-sm" style={{ width:"100%", justifyContent:"center" }}>
                詳細レポートを見る {I.arrowR}
              </button>
            </div>
          </div>

          {/* Right: AI提案 */}
          <div className="tc-card" style={{ padding: 22, alignSelf: "start" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              {React.cloneElement(I.sparkle, { size: 16 })}
              <div style={{ fontSize: 15, fontWeight: 700 }}>来月の重点施策</div>
              <span className="tc-badge tc-badge-mute">AI提案</span>
            </div>
            {[
              { t: "初回カット＋カラー訴求", detail: "新規客向けGoogle投稿を週1本アップ。来月の新規予約+10%見込み。", ch: "google" },
              { t: "スタイリスト紹介投稿",   detail: "Instagram でKENTA・YUI各1本。フォロワー接触率+25%見込み。", ch: "insta" },
              { t: "雨の日 当日予約LINE配信",detail: "梅雨時期の閑散時間帯を埋める。予約率+8%見込み。", ch: "line" },
            ].map((s, i) => (
              <div key={i} style={{ padding: "12px 14px", marginBottom: 10, background: "var(--surface-2)", borderRadius: 10, border: "1px solid var(--line)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <ChannelChip id={s.ch} size="sm" />
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{s.t}</div>
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.6 }}>{s.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

window.StoresListView = StoresListView;
window.ApprovalQueueView = ApprovalQueueView;
window.CompetitorsView = CompetitorsView;
window.SettingsView = SettingsView;
window.OwnerPCDashboard = OwnerPCDashboard;
