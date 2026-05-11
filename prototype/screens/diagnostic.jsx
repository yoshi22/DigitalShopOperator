// 無料店舗診断レポート — Salon Lumo 表参道

const DiagnosticReport = () => (
  <div style={{ background: "var(--bg)", padding: 28, fontFamily: "var(--font-jp)" }}>
    {/* Cover */}
    <div className="tc-card" style={{
      padding: 28, marginBottom: 16,
      background: "linear-gradient(180deg, var(--surface) 0%, var(--p-50) 220%)",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <span className="tc-badge tc-badge-mute">無料診断レポート</span>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>2026年5月10日 作成</span>
          </div>
          <div style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>美容室 / 表参道</div>
          <h1 style={{ fontSize: 28, margin: "4px 0 4px", letterSpacing: "-.01em" }}>Salon Lumo 表参道</h1>
          <div style={{ fontSize: 12.5, color: "var(--muted)" }}>
            Googleマップ評価 4.6 ★ ・ 口コミ 287件 ・ 競合3店舗中 3位
          </div>
        </div>
        <div className="tc-logo" style={{ fontSize: 13 }}>
          <span className="tc-logo-mark"></span>
          <span>デジタル店長</span>
        </div>
      </div>

      {/* Score band */}
      <div style={{
        marginTop: 24, padding: 22,
        background: "var(--surface)", border: "1px solid var(--line)",
        borderRadius: 14,
        display: "grid", gridTemplateColumns: "auto 1px 1fr auto", gap: 24, alignItems: "center",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Ring value={56} size={88} />
          <div>
            <div style={{ fontSize: 11.5, color: "var(--muted)", fontWeight: 600 }}>総合スコア</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 2 }}>
              <span className="tc-num" style={{ fontSize: 30, fontWeight: 800 }}>56</span>
              <span style={{ color: "var(--muted)", fontWeight: 600, fontSize: 14 }}>/ 100</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--warn)", fontWeight: 700, marginTop: 2 }}>改善余地：高</div>
          </div>
        </div>
        <div style={{ background: "var(--line)", height: 60 }} />
        <div>
          <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600, marginBottom: 6 }}>
            業界平均との比較（美容室・東京都内）
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            <CompareBar label="貴店舗" value={56} />
            <CompareBar label="業界平均" value={64} muted />
            <CompareBar label="上位25%" value={82} muted />
          </div>
        </div>
        <button className="tc-btn tc-btn-primary">
          {I.download} レポートを保存
        </button>
      </div>
    </div>

    {/* Diagnostic items grid */}
    <div className="tc-card" style={{ padding: 22, marginBottom: 16 }}>
      <SectionHead num="01" title="診断項目別スコア" sub="5つの観点で店舗のオンライン状態を評価しました。" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginTop: 18 }}>
        {[
          { t: "Googleマップ情報", v: 72, hint: "営業時間・属性は整備済。写真カテゴリに不足あり。" },
          { t: "口コミ対応",      v: 45, hint: "返信率45%。低評価への返信が3件未対応。" },
          { t: "写真・投稿",      v: 38, hint: "Google投稿が42日間停止。写真更新も低頻度。" },
          { t: "予約導線",        v: 64, hint: "予約ボタンあり。ただしモバイル動線が長い。" },
          { t: "競合比較",        v: 50, hint: "近隣3店舗中3位。投稿頻度・写真数で劣後。" },
        ].map((d, i) => <DiagItem key={i} {...d} />)}
      </div>
    </div>

    {/* Detail breakdown */}
    <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 16, marginBottom: 16 }}>
      <div className="tc-card" style={{ padding: 22 }}>
        <SectionHead num="02" title="競合比較" sub="近隣の同業3店舗と主要KPIを比較します。" />
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 16, fontSize: 12.5 }}>
          <thead>
            <tr style={{ color: "var(--muted)", fontSize: 11.5, textAlign: "left" }}>
              <th style={{ fontWeight: 600, padding: "8px 10px", borderBottom: "1px solid var(--line)" }}>店舗</th>
              <th style={{ fontWeight: 600, padding: "8px 10px", borderBottom: "1px solid var(--line)", textAlign: "right" }}>口コミ</th>
              <th style={{ fontWeight: 600, padding: "8px 10px", borderBottom: "1px solid var(--line)", textAlign: "right" }}>評価</th>
              <th style={{ fontWeight: 600, padding: "8px 10px", borderBottom: "1px solid var(--line)", textAlign: "right" }}>返信率</th>
              <th style={{ fontWeight: 600, padding: "8px 10px", borderBottom: "1px solid var(--line)", textAlign: "right" }}>月投稿</th>
              <th style={{ fontWeight: 600, padding: "8px 10px", borderBottom: "1px solid var(--line)", textAlign: "right" }}>写真数</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["★ Salon Lumo（貴店舗）", 287, 4.6, "45%", 0, 142, true],
              ["hair studio A",  412, 4.7, "98%", 12, 380],
              ["omotesando beauty B", 198, 4.5, "82%", 8,  264],
              ["atelier hair C", 156, 4.4, "61%", 6,  189],
            ].map(([n, c, r, rep, p, ph, mine], i) => (
              <tr key={i} style={{ background: mine ? "var(--p-50)" : "transparent" }}>
                <td style={{ padding: "11px 10px", fontWeight: mine ? 700 : 500, color: mine ? "var(--p-700)" : "var(--ink-2)" }}>{n}</td>
                <td className="tc-num" style={{ padding: "11px 10px", textAlign: "right" }}>{c}</td>
                <td className="tc-num" style={{ padding: "11px 10px", textAlign: "right" }}>{r}</td>
                <td className="tc-num" style={{ padding: "11px 10px", textAlign: "right",
                  color: rep === "45%" ? "var(--risk)" : "var(--ink-2)", fontWeight: rep === "45%" ? 700 : 500 }}>{rep}</td>
                <td className="tc-num" style={{ padding: "11px 10px", textAlign: "right",
                  color: p === 0 ? "var(--risk)" : "var(--ink-2)", fontWeight: p === 0 ? 700 : 500 }}>{p}</td>
                <td className="tc-num" style={{ padding: "11px 10px", textAlign: "right" }}>{ph}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ marginTop: 14, padding: 14, background: "var(--warn-bg)", borderRadius: 10, border: "1px solid #EBD9A7", display: "flex", gap: 10 }}>
          <span style={{ color: "#A9762A", flex: "0 0 auto", marginTop: 2 }}>{I.warn}</span>
          <div style={{ fontSize: 12.5, color: "#5C4111", lineHeight: 1.7 }}>
            <b>競合より弱い点：</b> 返信率と月間投稿数が3店舗で最も低い水準です。特に投稿頻度は0件のため、Googleマップでの露出が下がっています。
          </div>
        </div>
      </div>

      <div className="tc-card" style={{ padding: 22 }}>
        <SectionHead num="03" title="低評価口コミの主要要因" sub="評価3以下の口コミを自動分類しました。" />
        <div style={{ marginTop: 16 }}>
          {[
            { cat: "待ち時間", count: 7, pct: 38, sample: "予約時間より20分以上待たされました…" },
            { cat: "価格に対する満足度", count: 4, pct: 22, sample: "想定より高くなった理由が不明確で…" },
            { cat: "施術後の仕上がり", count: 3, pct: 17, sample: "希望の色味と違ったまま施術が進み…", risk: true },
            { cat: "予約変更対応",   count: 2, pct: 11, sample: "電話の繋がりが悪く変更が…" },
            { cat: "店内環境",       count: 2, pct: 11, sample: "席の間隔が狭く落ち着かない…" },
          ].map((r, i) => (
            <div key={i} style={{
              padding: "12px 0", borderBottom: i < 4 ? "1px dashed var(--line-2)" : "none",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{r.cat}</span>
                {r.risk && <span className="tc-risk-chip">要確認</span>}
                <span style={{ marginLeft: "auto", fontSize: 11.5, color: "var(--muted)" }}>{r.count}件 / {r.pct}%</span>
              </div>
              <div className="tc-meter" style={{ marginTop: 6 }}>
                <span style={{ width: `${r.pct * 2.5}%`, background: r.risk ? "#C8634F" : "var(--p-500)" }}></span>
              </div>
              <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 6, fontStyle: "italic" }}>「{r.sample}」</div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Priority + actions */}
    <div className="tc-card" style={{ padding: 22, marginBottom: 16 }}>
      <SectionHead num="04" title="今月やるべき施策" sub="改善余地と効果見込みから、優先度を提案します。" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12, marginTop: 16 }}>
        {[
          { p: "高", t: "未返信の低評価3件への返信", impact: "口コミスコア +12 見込み", time: "1〜2日", risk: true },
          { p: "高", t: "Google投稿の再開（週1〜2本）", impact: "マップ閲覧 +15〜20% 見込み", time: "週次運用" },
          { p: "中", t: "スタイリスト紹介ページの追加", impact: "予約率 +8% 見込み", time: "2週間" },
          { p: "中", t: "施術メニューの初心者向け書き直し", impact: "問合せ削減・客単価安定", time: "2週間" },
          { p: "低", t: "施術前後写真の追加（スタイル別）", impact: "写真クリック +30%", time: "1ヶ月" },
          { p: "低", t: "雨の日キャンペーンLINE配信", impact: "閑散時間帯の埋まり改善", time: "随時" },
        ].map((a, i) => <ActionCard key={i} {...a} />)}
      </div>
    </div>

    {/* CTA */}
    <div style={{
      borderRadius: 16, padding: 28,
      background: "var(--p-700)", color: "#fff",
      display: "grid", gridTemplateColumns: "1fr auto", gap: 32, alignItems: "center",
    }}>
      <div>
        <div style={{ fontSize: 12, color: "var(--p-200)", fontWeight: 700, letterSpacing: ".08em", marginBottom: 6 }}>
          NEXT STEP
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-.01em" }}>
          上記の施策、私たちが代わりに運用します。
        </div>
        <div style={{ fontSize: 13.5, color: "rgba(255,255,255,.78)", marginTop: 6, lineHeight: 1.7 }}>
          口コミ返信・投稿・レポート作成までデジタル店長が代行。オーナー様はスマホで確認・承認するだけです。
        </div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button className="tc-btn" style={{ background: "rgba(255,255,255,.12)", color: "#fff", border: "1px solid rgba(255,255,255,.25)", padding: "12px 18px" }}>プランを比較</button>
        <button className="tc-btn" style={{ background: "#fff", color: "var(--p-700)", padding: "12px 18px" }}>運用を相談する {I.arrowR}</button>
      </div>
    </div>
  </div>
);

const SectionHead = ({ num, title, sub }) => (
  <div>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{
        width: 26, height: 26, borderRadius: 7,
        background: "var(--p-50)", color: "var(--p-700)",
        display: "grid", placeItems: "center",
        fontFamily: "var(--font-num)", fontSize: 11, fontWeight: 800,
      }}>{num}</span>
      <div style={{ fontSize: 16, fontWeight: 700 }}>{title}</div>
    </div>
    <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 6 }}>{sub}</div>
  </div>
);

const CompareBar = ({ label, value, muted }) => (
  <div style={{ flex: 1 }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, color: muted ? "var(--muted)" : "var(--p-700)", fontWeight: 600 }}>
      <span>{label}</span>
      <span className="tc-num">{value}</span>
    </div>
    <div className="tc-meter" style={{ marginTop: 4 }}>
      <span style={{ width: `${value}%`, background: muted ? "var(--muted-2)" : "var(--p-500)" }} />
    </div>
  </div>
);

const DiagItem = ({ t, v, hint }) => {
  const tone = v >= 70 ? "ok" : v >= 50 ? "warn" : "risk";
  const color = tone === "ok" ? "var(--p-500)" : tone === "warn" ? "#C99136" : "#C8634F";
  const bg = tone === "ok" ? "var(--p-50)" : tone === "warn" ? "var(--warn-bg)" : "var(--risk-bg)";
  return (
    <div style={{
      padding: 16, borderRadius: 12,
      background: "var(--surface-2)", border: "1px solid var(--line)",
    }}>
      <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--ink-2)", minHeight: 36 }}>{t}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4, margin: "8px 0 2px" }}>
        <span className="tc-num" style={{ fontSize: 28, fontWeight: 800, color }}>{v}</span>
        <span style={{ fontSize: 12, color: "var(--muted-2)", fontWeight: 600 }}>/100</span>
      </div>
      <div className="tc-meter" style={{ marginBottom: 10 }}>
        <span style={{ width: `${v}%`, background: color }} />
      </div>
      <div style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.6, padding: "8px 10px", background: bg, borderRadius: 6 }}>
        {hint}
      </div>
    </div>
  );
};

const ActionCard = ({ p, t, impact, time, risk }) => {
  const tone = p === "高" ? "risk" : p === "中" ? "warn" : "info";
  return (
    <div style={{
      padding: 14, borderRadius: 10,
      background: "var(--surface-2)",
      border: "1px solid var(--line)",
      display: "flex", gap: 12,
    }}>
      <div style={{
        width: 44, flex: "0 0 auto", textAlign: "center",
        padding: "8px 4px", borderRadius: 8,
        background: tone === "risk" ? "#FAEDEA" : tone === "warn" ? "#FBF2DF" : "#ECF1F6",
        color: tone === "risk" ? "#802F26" : tone === "warn" ? "#7A5418" : "var(--info)",
      }}>
        <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: ".06em" }}>優先度</div>
        <div style={{ fontSize: 17, fontWeight: 800 }}>{p}</div>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 13.5, fontWeight: 700 }}>{t}</span>
          {risk && <span className="tc-risk-chip">要確認</span>}
        </div>
        <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 6, display: "flex", gap: 12 }}>
          <span>効果見込み：<b style={{ color: "var(--p-600)" }}>{impact}</b></span>
        </div>
        <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>所要：{time}</div>
      </div>
    </div>
  );
};

window.DiagnosticReport = DiagnosticReport;
