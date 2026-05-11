// mobile.jsx — オーナー向けモバイル3画面: OwnerMobileDashboard, ReviewsMobileView, MonthlyReportMobile

/* ============================================================
   1. OwnerMobileDashboard — オーナーホーム
   ============================================================ */
const NOTIFS = [
  { id: "n1", icon: "warn",  text: "新しい低評価口コミが届きました（★2）", time: "11分前", unread: true },
  { id: "n2", icon: "check", text: "Instagram投稿が承認されました", time: "1時間前", unread: true },
  { id: "n3", icon: "bell",  text: "5月の月次レポートが完成しました", time: "昨日",   unread: false },
  { id: "n4", icon: "cal",   text: "明日の投稿スケジュールを確認してください", time: "昨日", unread: false },
];

const OwnerMobileDashboard = () => {
  const [queue] = useLocalState("dso:approval-queue", []);
  const [ownerApproved] = useLocalState("dso:owner-approved", []);
  const pendingCount = queue.length;

  return (
    <IOSDevice width={420} height={900}>
      <div style={{ height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ padding: "12px 16px 14px", background: "var(--surface)", borderBottom: "1px solid var(--line)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="tc-logo-mark" style={{ width: 28, height: 28 }}></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>Salon Lumo 表参道</div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>おはようございます、山田オーナー</div>
            </div>
            <div style={{ position: "relative" }}>
              <button className="tc-btn tc-btn-ghost tc-btn-xs" style={{ padding: 6 }}>{I.bell}</button>
              <span style={{
                position: "absolute", top: 2, right: 2,
                width: 8, height: 8, borderRadius: "50%",
                background: "var(--risk)", border: "2px solid var(--surface)",
              }} />
            </div>
          </div>
        </div>

        <div className="tc-scroll" style={{ flex: 1, overflow: "auto" }}>
          {/* Approval CTA */}
          {pendingCount > 0 && (
            <div style={{ margin: "14px 14px 0", padding: "14px 16px", background: "var(--p-50)", borderRadius: 12, border: "1px solid var(--p-200)", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--p-500)", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 18, flex: "0 0 auto" }}>
                {pendingCount}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>確認待ちの項目があります</div>
                <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 2 }}>投稿・キャンペーン・返信を承認してください</div>
              </div>
              {React.cloneElement(I.arrowR, { size: 16, style: { color: "var(--p-600)" } })}
            </div>
          )}

          {/* KPIs */}
          <div style={{ padding: "14px 14px 0" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", marginBottom: 10, letterSpacing: ".06em" }}>今月のスコア</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { label: "総合スコア", value: "56", max: 100, unit: "pt", color: "var(--p-500)" },
                { label: "口コミ評価", value: "3.8", max: 5, unit: "★", color: "#E6A817" },
                { label: "投稿数",     value: "9",  max: 20, unit: "件", color: "#3A7BC8" },
                { label: "返信率",     value: "72", max: 100, unit: "%", color: "#5BA08C" },
              ].map(k => (
                <div key={k.label} className="tc-card" style={{ padding: "12px 14px" }}>
                  <div style={{ fontSize: 10.5, color: "var(--muted)", fontWeight: 600, marginBottom: 6 }}>{k.label}</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
                    <span style={{ fontSize: 24, fontFamily: "var(--font-num)", fontWeight: 700, color: k.color }}>{k.value}</span>
                    <span style={{ fontSize: 11, color: "var(--muted)" }}>{k.unit}</span>
                  </div>
                  <div style={{ marginTop: 8, height: 4, borderRadius: 2, background: "var(--bg-soft)" }}>
                    <div style={{ width: `${(parseFloat(k.value) / k.max) * 100}%`, height: "100%", borderRadius: 2, background: k.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent activity */}
          <div style={{ padding: "16px 14px 0" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", marginBottom: 10, letterSpacing: ".06em" }}>最近の通知</div>
            <div className="tc-card" style={{ padding: 0, overflow: "hidden" }}>
              {NOTIFS.map((n, i) => (
                <div key={n.id} style={{
                  display: "flex", alignItems: "flex-start", gap: 12, padding: "12px 14px",
                  borderBottom: i < NOTIFS.length - 1 ? "1px solid var(--line)" : "none",
                  background: n.unread ? "var(--p-50)" : "transparent",
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%", flex: "0 0 auto",
                    background: n.icon === "warn" ? "#FFEDEF" : n.icon === "check" ? "var(--p-50)" : "var(--bg-soft)",
                    color: n.icon === "warn" ? "var(--risk)" : n.icon === "check" ? "var(--p-600)" : "var(--muted)",
                    display: "grid", placeItems: "center",
                  }}>
                    {n.icon === "warn"  ? React.cloneElement(I.warn,  { size: 14 }) :
                     n.icon === "check" ? React.cloneElement(I.check, { size: 14 }) :
                     n.icon === "cal"   ? React.cloneElement(I.cal,   { size: 14 }) :
                                          React.cloneElement(I.bell,  { size: 14 })}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12.5, lineHeight: 1.5, fontWeight: n.unread ? 600 : 400 }}>{n.text}</div>
                    <div style={{ fontSize: 10.5, color: "var(--muted)", marginTop: 3 }}>{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div style={{ padding: "16px 14px 24px" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", marginBottom: 10, letterSpacing: ".06em" }}>クイックアクセス</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { label: "承認キュー",   icon: I.check,  badge: pendingCount },
                { label: "口コミ返信",   icon: I.chat,   badge: 2 },
                { label: "月次レポート", icon: I.doc,    badge: null },
                { label: "投稿カレンダー", icon: I.cal,  badge: null },
              ].map(q => (
                <button key={q.label} className="tc-card" style={{ padding: "12px 14px", textAlign: "left", display: "flex", alignItems: "center", gap: 8, cursor: "pointer", border: "none", background: "var(--surface)", borderRadius: 12, fontFamily: "var(--font-jp)" }}>
                  <span style={{ color: "var(--p-600)" }}>{q.icon}</span>
                  <span style={{ fontSize: 13, fontWeight: 500, flex: 1 }}>{q.label}</span>
                  {q.badge ? (
                    <span style={{ fontSize: 10.5, fontWeight: 700, background: "var(--p-500)", color: "#fff", borderRadius: 999, padding: "1px 6px" }}>{q.badge}</span>
                  ) : null}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </IOSDevice>
  );
};

window.OwnerMobileDashboard = OwnerMobileDashboard;

/* ============================================================
   2. ReviewsMobileView — 口コミタイムライン (モバイル)
   ============================================================ */
const MOBILE_REVIEWS = [
  {
    id: "mr1", name: "K.M.", rating: 2, date: "2026-05-09",
    text: "予約時間の20分後にようやく案内されました。声かけが一切無かったのは残念です。",
    reply: "K.M.様、お待たせしてしまい申し訳ございませんでした。混雑時の声かけは店舗としても改善点と捉え、5月より受付対応を見直しております。",
    ch: "google", risk: true,
  },
  {
    id: "mr2", name: "M.T.", rating: 5, date: "2026-05-08",
    text: "カラーの仕上がりがとても良かったです。KENTAさんの提案がイメージ通りで大満足です！",
    reply: "M.T.様、ありがとうございます！KENTAへも共有させていただきます。またのご来店をお待ちしております。",
    ch: "google", risk: false,
  },
  {
    id: "mr3", name: "S.Y.", rating: 4, date: "2026-05-07",
    text: "施術の丁寧さはとても良かったです。次回もお願いしたいと思います。",
    reply: "S.Y.様、嬉しいお言葉をありがとうございます。次回もご満足いただけるよう努めてまいります。",
    ch: "google", risk: false,
  },
  {
    id: "mr4", name: "A.N.", rating: 3, date: "2026-05-06",
    text: "技術は悪くないのですが、待合スペースが少し狭く感じました。",
    reply: "A.N.様、ご意見ありがとうございます。快適にお過ごしいただけるよう、待合スペースの改善を検討してまいります。",
    ch: "insta", risk: false,
  },
];

const ReviewsMobileView = () => {
  const [approved, setApproved] = useLocalState("dso:mobile-reviews-approved", []);
  const [expanded, setExpanded] = useState(null);

  const pending = MOBILE_REVIEWS.filter(r => !approved.includes(r.id));
  const approvedList = MOBILE_REVIEWS.filter(r => approved.includes(r.id));

  const approve = (id) => setApproved(prev => [...prev, id]);

  return (
    <IOSDevice width={420} height={900}>
      <div style={{ height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ padding: "12px 16px 14px", background: "var(--surface)", borderBottom: "1px solid var(--line)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="tc-logo-mark" style={{ width: 28, height: 28 }}></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>Salon Lumo 表参道</div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>口コミ返信案</div>
            </div>
            <div style={{ fontSize: 11.5, color: "var(--muted)" }}>
              未承認 <b style={{ color: pending.length > 0 ? "var(--risk)" : "var(--p-600)" }}>{pending.length}</b>件
            </div>
          </div>
        </div>

        <div className="tc-scroll" style={{ flex: 1, overflow: "auto", padding: "12px 14px" }}>
          {pending.length === 0 ? (
            <div style={{ display: "grid", placeItems: "center", height: 200, textAlign: "center" }}>
              <div>
                <div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--p-50)", color: "var(--p-600)", display: "grid", placeItems: "center", margin: "0 auto 12px" }}>
                  {React.cloneElement(I.check, { size: 24, sw: 2.4 })}
                </div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>全ての返信を承認しました</div>
                <div style={{ color: "var(--muted)", fontSize: 12.5, marginTop: 6 }}>返信は順次投稿されます</div>
              </div>
            </div>
          ) : (
            <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600, marginBottom: 10, letterSpacing: ".06em" }}>
              承認待ち {pending.length}件
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {pending.map(r => (
              <MobileReviewCard key={r.id} review={r} expanded={expanded === r.id}
                onToggle={() => setExpanded(expanded === r.id ? null : r.id)}
                onApprove={() => approve(r.id)} />
            ))}
          </div>

          {approvedList.length > 0 && (
            <>
              <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600, margin: "20px 0 10px", letterSpacing: ".06em" }}>
                承認済み {approvedList.length}件
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {approvedList.map(r => (
                  <div key={r.id} className="tc-card" style={{ padding: "12px 14px", opacity: 0.65 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Stars value={r.rating} size={11} />
                      <span style={{ fontSize: 11, color: "var(--muted)" }}>{r.name} 様</span>
                      <span style={{ marginLeft: "auto", fontSize: 10.5, fontWeight: 600, color: "var(--p-600)", display: "flex", alignItems: "center", gap: 4 }}>
                        {React.cloneElement(I.check, { size: 12 })} 承認済
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.6, marginTop: 6 }}>{r.text}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          <div style={{ height: 24 }} />
        </div>
      </div>
    </IOSDevice>
  );
};

const MobileReviewCard = ({ review: r, expanded, onToggle, onApprove }) => (
  <div className="tc-card" style={{ padding: 0, overflow: "hidden", border: r.risk ? "1px solid #F2C9BE" : undefined }}>
    {r.risk && (
      <div style={{ padding: "6px 14px", background: "#FFF3F0", fontSize: 11, color: "#7A2A1F", display: "flex", alignItems: "center", gap: 6, fontWeight: 600 }}>
        {React.cloneElement(I.warn, { size: 12 })} 低評価口コミ — 要確認
      </div>
    )}
    <div style={{ padding: "12px 14px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <Stars value={r.rating} size={12} />
        <span style={{ fontSize: 11.5, color: "var(--muted)" }}>{r.name} 様</span>
        <ChannelChip id={r.ch} size="xs" style={{ marginLeft: "auto" }} />
      </div>
      <div style={{ fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.65 }}>{r.text}</div>

      <button onClick={onToggle} style={{
        width: "100%", textAlign: "left", marginTop: 10, padding: "8px 10px",
        background: "var(--p-50)", borderRadius: 8, border: "1px dashed var(--p-200)",
        cursor: "pointer", fontFamily: "var(--font-jp)",
      }}>
        <div style={{ fontSize: 10.5, fontWeight: 700, color: "var(--p-700)", marginBottom: expanded ? 6 : 0 }}>
          AI返信案 {expanded ? "▲" : "▼"}
        </div>
        {expanded && (
          <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.7 }}>{r.reply}</div>
        )}
      </button>

      {expanded && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 8, marginTop: 10 }}>
          <button className="tc-btn tc-btn-secondary tc-btn-sm" style={{ justifyContent: "center" }}>
            修正依頼
          </button>
          <button className="tc-btn tc-btn-primary tc-btn-sm" onClick={onApprove} style={{ justifyContent: "center" }}>
            {React.cloneElement(I.check, { size: 14 })} 承認して投稿
          </button>
        </div>
      )}
    </div>
  </div>
);

window.ReviewsMobileView = ReviewsMobileView;

/* ============================================================
   3. MonthlyReportMobile — 月次レポート (モバイル最適化)
   ============================================================ */
const REPORT_KPIS = [
  { label: "総合スコア",   value: 56,  prev: 49,  max: 100, unit: "pt",   color: "var(--p-500)" },
  { label: "Googleレビュー",value: 3.8, prev: 3.5, max: 5,   unit: "★",   color: "#E6A817" },
  { label: "投稿本数",     value: 9,   prev: 7,   max: 20,  unit: "本",   color: "#3A7BC8" },
  { label: "口コミ返信率", value: 72,  prev: 55,  max: 100, unit: "%",    color: "#5BA08C" },
  { label: "写真更新",     value: 14,  prev: 8,   max: 30,  unit: "枚",   color: "#7B68C8" },
  { label: "MEO順位",      value: 4,   prev: 7,   max: 10,  unit: "位",   color: "#E06B5A", invert: true },
];

const NEXT_ACTIONS = [
  { id: "na1", done: false, text: "梅雨時期の雨の日キャンペーンを準備する（6月中旬）" },
  { id: "na2", done: false, text: "スタイリスト紹介投稿を週2回ペースで継続する" },
  { id: "na3", done: true,  text: "低評価口コミ (K.M.様) への返信を投稿する" },
  { id: "na4", done: false, text: "Googleビジネスプロフィールに春メニュー写真を追加する" },
  { id: "na5", done: false, text: "LINE公式アカウントの友達追加QRを店内に設置する" },
  { id: "na6", done: true,  text: "月次レポートをオーナーに共有する" },
];

const MonthlyReportMobile = () => {
  const [checks, setChecks] = useLocalState("dso:report-checks", NEXT_ACTIONS.reduce((a, n) => ({ ...a, [n.id]: n.done }), {}));
  const doneCount = Object.values(checks).filter(Boolean).length;

  const toggle = (id) => setChecks(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <IOSDevice width={420} height={900}>
      <div style={{ height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ padding: "12px 16px 14px", background: "var(--surface)", borderBottom: "1px solid var(--line)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="tc-logo-mark" style={{ width: 28, height: 28 }}></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>Salon Lumo 表参道</div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>2026年4月 月次レポート</div>
            </div>
            <button className="tc-btn tc-btn-ghost tc-btn-xs" style={{ padding: 6 }}>{I.download}</button>
          </div>
        </div>

        <div className="tc-scroll" style={{ flex: 1, overflow: "auto" }}>
          {/* Score ring */}
          <div style={{ padding: "16px 14px 0", display: "flex", alignItems: "center", gap: 16 }}>
            <Ring value={56} size={72} stroke={6} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>総合スコア 56 pt</div>
              <div style={{ fontSize: 11.5, color: "var(--p-600)", fontWeight: 600, marginTop: 2 }}>先月比 +7pt 改善</div>
              <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4, lineHeight: 1.6 }}>
                口コミ返信率・投稿頻度が<br />特に改善しました
              </div>
            </div>
          </div>

          {/* KPI list */}
          <div style={{ padding: "14px 14px 0" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", marginBottom: 10, letterSpacing: ".06em" }}>各指標の推移</div>
            <div className="tc-card" style={{ padding: 0, overflow: "hidden" }}>
              {REPORT_KPIS.map((k, i) => {
                const improved = k.invert ? k.value < k.prev : k.value > k.prev;
                const diff = k.invert
                  ? k.prev - k.value
                  : k.value - k.prev;
                const pct = Math.min((k.value / k.max) * 100, 100);
                return (
                  <div key={k.label} style={{
                    padding: "12px 14px",
                    borderBottom: i < REPORT_KPIS.length - 1 ? "1px solid var(--line)" : "none",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                      <span style={{ fontSize: 12.5, fontWeight: 600, flex: 1 }}>{k.label}</span>
                      <span style={{ fontFamily: "var(--font-num)", fontSize: 17, fontWeight: 700, color: k.color }}>{k.value}</span>
                      <span style={{ fontSize: 11, color: "var(--muted)" }}>{k.unit}</span>
                      <span style={{
                        fontSize: 10.5, fontWeight: 700,
                        color: improved ? "var(--p-600)" : "var(--risk)",
                        background: improved ? "var(--p-50)" : "#FFEDEF",
                        padding: "1px 6px", borderRadius: 999,
                      }}>
                        {improved ? "+" : "-"}{Math.abs(diff)}{k.unit}
                      </span>
                    </div>
                    <div style={{ height: 4, borderRadius: 2, background: "var(--bg-soft)" }}>
                      <div style={{ width: `${pct}%`, height: "100%", borderRadius: 2, background: k.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Next actions */}
          <div style={{ padding: "16px 14px 0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", letterSpacing: ".06em", flex: 1 }}>来月の施策チェックリスト</div>
              <span style={{ fontSize: 11, color: "var(--p-600)", fontWeight: 600 }}>{doneCount}/{NEXT_ACTIONS.length}</span>
            </div>
            <div className="tc-card" style={{ padding: 0, overflow: "hidden" }}>
              {NEXT_ACTIONS.map((a, i) => (
                <button key={a.id} onClick={() => toggle(a.id)} style={{
                  width: "100%", textAlign: "left", display: "flex", alignItems: "flex-start", gap: 10,
                  padding: "12px 14px", border: "none", cursor: "pointer", fontFamily: "var(--font-jp)",
                  background: checks[a.id] ? "var(--p-50)" : "var(--surface)",
                  borderBottom: i < NEXT_ACTIONS.length - 1 ? "1px solid var(--line)" : "none",
                }}>
                  <div style={{
                    width: 18, height: 18, borderRadius: 4, flex: "0 0 auto", marginTop: 1,
                    background: checks[a.id] ? "var(--p-500)" : "transparent",
                    border: checks[a.id] ? "none" : "2px solid var(--line-2)",
                    display: "grid", placeItems: "center", color: "#fff",
                  }}>
                    {checks[a.id] && React.cloneElement(I.check, { size: 11, sw: 2.5 })}
                  </div>
                  <div style={{
                    fontSize: 12.5, lineHeight: 1.6, flex: 1,
                    color: checks[a.id] ? "var(--muted)" : "var(--ink)",
                    textDecoration: checks[a.id] ? "line-through" : "none",
                  }}>{a.text}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Download CTA */}
          <div style={{ padding: "16px 14px 28px" }}>
            <button className="tc-btn tc-btn-secondary" style={{ width: "100%", justifyContent: "center", gap: 8 }}>
              {React.cloneElement(I.download, { size: 15 })}
              PDFレポートをダウンロード
            </button>
          </div>
        </div>
      </div>
    </IOSDevice>
  );
};

window.MonthlyReportMobile = MonthlyReportMobile;
