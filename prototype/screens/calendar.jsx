// 投稿カレンダー画面

const POSTS = [
  { d: 5, ch: "google", t: "GW営業のお知らせ", state: "公開済み" },
  { d: 7, ch: "insta",  t: "5月のヘアトレンド3選", state: "公開済み" },
  { d: 9, ch: "line",   t: "母の日キャンペーン", state: "公開済み" },
  { d: 12, ch: "google", t: "新色カラー入荷", state: "顧客承認待ち" },
  { d: 14, ch: "insta",  t: "スタイリスト紹介 / KENTA", state: "AI生成済み" },
  { d: 14, ch: "google", t: "ご新規様カット+カラー20%OFF", state: "人間確認済み" },
  { d: 17, ch: "line",   t: "雨の日 当日予約20%OFF", state: "顧客承認待ち", risk: true },
  { d: 18, ch: "insta",  t: "夏に向けたケア提案", state: "AI生成済み" },
  { d: 21, ch: "google", t: "梅雨時期のスタイリングのコツ", state: "下書き" },
  { d: 23, ch: "insta",  t: "ビフォーアフター集", state: "下書き" },
  { d: 25, ch: "lp",     t: "夏限定キャンペーンLP", state: "AI生成済み" },
  { d: 28, ch: "google", t: "新スタイリスト入店", state: "下書き" },
  { d: 30, ch: "line",   t: "月末ご予約感謝メッセージ", state: "下書き" },
];

const PostCalendar = () => {
  const [chFilter, setChFilter] = useState("all");
  const filteredPosts = POSTS.filter(p => chFilter === "all" || p.ch === chFilter);

  // Build May 2026 calendar — May 1 is Friday
  const startWeekday = 5; // Fri
  const daysInMonth = 31;
  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div style={{ display: "flex", height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)" }}>
      <Sidebar active="cal" />
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <TopBar
          sub="運用 / Content Calendar"
          title="投稿カレンダー"
          right={
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>店舗:</span>
              <button className="tc-btn tc-btn-secondary tc-btn-sm">Salon Lumo 表参道 ▾</button>
              <button className="tc-btn tc-btn-secondary tc-btn-sm">{I.sparkle} AI一括生成</button>
              <button className="tc-btn tc-btn-primary tc-btn-sm">{I.plus} 新規投稿</button>
            </div>
          }
        />
        <div className="tc-scroll" style={{ flex: 1, overflow: "auto", padding: 24 }}>
          {/* Toolbar */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button className="tc-btn tc-btn-secondary tc-btn-xs" style={{ width: 28, padding: 0, justifyContent: "center" }}>‹</button>
              <div style={{ fontSize: 17, fontWeight: 700 }}>2026年 5月</div>
              <button className="tc-btn tc-btn-secondary tc-btn-xs" style={{ width: 28, padding: 0, justifyContent: "center" }}>›</button>
              <button className="tc-btn tc-btn-ghost tc-btn-xs" style={{ marginLeft: 4 }}>今日</button>
            </div>
            <div style={{ display: "flex", gap: 6, padding: 3, background: "var(--bg-soft)", borderRadius: 8 }}>
              {[
                ["all", "全チャネル"],
                ["google", "Google"],
                ["insta", "Instagram"],
                ["line", "LINE"],
              ].map(([k, l]) => (
                <button key={k} onClick={() => setChFilter(k)} style={{
                  padding: "5px 12px", border: "none",
                  background: chFilter === k ? "var(--surface)" : "transparent",
                  boxShadow: chFilter === k ? "var(--sh-1)" : "none",
                  borderRadius: 6, fontSize: 12, fontWeight: 600,
                  color: chFilter === k ? "var(--ink)" : "var(--muted)",
                  cursor: "pointer",
                }}>{l}</button>
              ))}
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 12, fontSize: 11.5, color: "var(--muted)" }}>
              <Legend status="下書き" />
              <Legend status="AI生成済み" />
              <Legend status="人間確認済み" />
              <Legend status="顧客承認待ち" />
              <Legend status="公開済み" />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16 }}>
            {/* Calendar */}
            <div className="tc-card" style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", borderBottom: "1px solid var(--line)" }}>
                {["日", "月", "火", "水", "木", "金", "土"].map((d, i) => (
                  <div key={d} style={{
                    padding: "8px 10px", fontSize: 11.5, fontWeight: 700, letterSpacing: ".08em",
                    color: i === 0 ? "#C8634F" : i === 6 ? "var(--info)" : "var(--muted)",
                    background: "var(--surface-2)",
                    borderRight: i < 6 ? "1px solid var(--line)" : "none",
                  }}>{d}</div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)" }}>
                {cells.map((d, i) => {
                  const dayPosts = d ? filteredPosts.filter(p => p.d === d) : [];
                  const isToday = d === 10;
                  const wd = i % 7;
                  return (
                    <div key={i} style={{
                      borderRight: wd < 6 ? "1px solid var(--line)" : "none",
                      borderBottom: i < cells.length - 7 ? "1px solid var(--line)" : "none",
                      minHeight: 96, padding: 6,
                      background: d ? "var(--surface)" : "var(--surface-2)",
                      position: "relative",
                    }}>
                      {d && (
                        <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 4 }}>
                          <span className="tc-num" style={{
                            fontSize: 11.5, fontWeight: 700,
                            color: isToday ? "#fff" : (wd === 0 ? "#C8634F" : wd === 6 ? "var(--info)" : "var(--ink-2)"),
                            background: isToday ? "var(--p-500)" : "transparent",
                            width: 20, height: 20, borderRadius: 999,
                            display: "grid", placeItems: "center",
                          }}>{d}</span>
                          {isToday && <span style={{ fontSize: 10, color: "var(--p-600)", fontWeight: 700 }}>今日</span>}
                        </div>
                      )}
                      {dayPosts.map((p, j) => <CalChip key={j} p={p} />)}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: detail card */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="tc-card" style={{ padding: 0, overflow: "hidden" }}>
                <ImgPh label="新色カラー入荷" h={170} />
                <div style={{ padding: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <ChannelChip id="google" size="sm" />
                    <span style={{ fontSize: 11.5, color: "var(--muted)" }}>5月12日 (火) 10:00 公開予定</span>
                  </div>
                  <div style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 6 }}>
                    新色カラー入荷のお知らせ
                  </div>
                  <p style={{ fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.75, margin: 0 }}>
                    5月より、人気イルミナカラーに新色「アンバーベージュ」が登場しました。柔らかく透明感のある色味で、初夏にぴったりのスタイルに仕上がります…
                  </p>
                  <div style={{
                    marginTop: 10, padding: 10, background: "var(--surface-2)",
                    borderRadius: 8, fontSize: 11.5, color: "var(--ink-2)", lineHeight: 1.6,
                  }}>
                    <b style={{ color: "var(--p-700)" }}>投稿目的：</b>新規顧客向けの来店動機づくり<br />
                    <b style={{ color: "var(--p-700)" }}>CTA：</b>「予約する」ボタン
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}>
                    <StatusBadge status="顧客承認待ち" />
                    <span style={{ fontSize: 11, color: "var(--muted)" }}>残り 2日</span>
                    <button className="tc-btn tc-btn-ghost tc-btn-xs" style={{ marginLeft: "auto" }}>編集</button>
                  </div>
                </div>
              </div>

              <div className="tc-card" style={{ padding: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>5月のチャネル別投稿</div>
                {[
                  ["google", "Google投稿", 6, 8],
                  ["insta",  "Instagram", 5, 8],
                  ["line",   "LINE",     2, 4],
                  ["lp",     "LP",       1, 4],
                ].map(([id, l, n, max]) => (
                  <div key={id} style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", alignItems: "center", gap: 10, padding: "8px 0", borderTop: "1px dashed var(--line-2)" }}>
                    <ChannelChip id={id} size="sm" />
                    <div className="tc-meter">
                      <span style={{ width: `${(n / max) * 100}%`, background: channelMap[id]?.color || "var(--p-500)" }} />
                    </div>
                    <span className="tc-num" style={{ fontSize: 11.5, color: "var(--muted)", fontWeight: 700 }}>{n}/{max}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Legend = ({ status }) => {
  const map = {
    "下書き": "var(--muted-2)",
    "AI生成済み": "var(--info)",
    "人間確認済み": "var(--p-500)",
    "顧客承認待ち": "#C99136",
    "公開済み": "var(--p-700)",
  };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
      <span style={{ width: 8, height: 8, borderRadius: 2, background: map[status] }} />
      {status}
    </span>
  );
};

const CalChip = ({ p }) => {
  const c = channelMap[p.ch];
  const stateBorder = {
    "下書き": "1px dashed var(--muted-2)",
    "AI生成済み": "1px solid var(--info)",
    "人間確認済み": "1px solid var(--p-500)",
    "顧客承認待ち": "1px solid #C99136",
    "公開済み": "none",
  };
  const stateBg = {
    "下書き": "var(--bg-soft)",
    "AI生成済み": "var(--info-bg)",
    "人間確認済み": "var(--p-50)",
    "顧客承認待ち": "var(--warn-bg)",
    "公開済み": "var(--p-50)",
  };
  const stateColor = {
    "下書き": "var(--muted)",
    "AI生成済み": "var(--info)",
    "人間確認済み": "var(--p-700)",
    "顧客承認待ち": "#7A5418",
    "公開済み": "var(--p-700)",
  };
  return (
    <div style={{
      padding: "4px 6px", borderRadius: 5,
      background: stateBg[p.state], border: stateBorder[p.state],
      fontSize: 10.5, color: stateColor[p.state], fontWeight: 600,
      marginBottom: 3, display: "flex", alignItems: "center", gap: 4,
      lineHeight: 1.3,
    }}>
      <span style={{ width: 10, height: 10, color: c.color, flex: "0 0 auto", display: "grid", placeItems: "center" }}>
        {React.cloneElement(c.icon, { size: 10 })}
      </span>
      <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.t}</span>
      {p.risk && <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#C45B4A", flex: "0 0 auto" }} />}
    </div>
  );
};

window.PostCalendar = PostCalendar;
