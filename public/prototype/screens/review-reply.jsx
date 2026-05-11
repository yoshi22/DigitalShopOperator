// 口コミ分析・返信案生成画面 — interactive

const REVIEWS = [
  {
    id: "r1", rating: 5, name: "田中 美咲", date: "2026/05/08",
    body: "担当の方の提案がとても丁寧で、なりたいイメージを引き出してくれました。仕上がりも大満足です。次回も指名で予約させていただきます！",
    cats: ["接客", "技術", "再来店意向"], emotion: "positive",
    reply: "田中様、嬉しいお言葉をありがとうございます。なりたいイメージを共有いただけたおかげで、田中様にぴったりのスタイルをご提案できました。次回のご来店も心よりお待ちしております。",
    risk: false, status: "pending",
  },
  {
    id: "r2", rating: 2, name: "K. M.", date: "2026/05/07",
    body: "予約時間の20分後にようやく案内されました。混雑しているのは分かりますが、声かけが一切無かったのは残念です。",
    cats: ["待ち時間", "接客"], emotion: "negative",
    reply: "K.M.様、ご来店時にお待たせしてしまい、また状況のご説明もお伝えできず、誠に申し訳ございませんでした。混雑時の声かけは店舗としても改善点と捉えており、5月より受付対応を見直しております。よろしければ次回ご来店時、店長までご来店時刻をお伝えください。",
    risk: true, riskReason: "待ち時間に関するクレーム。改善策の表明を含むため、内容を確認してください。",
    status: "pending",
  },
  {
    id: "r3", rating: 4, name: "あや", date: "2026/05/06",
    body: "初めてのカラーでしたが、丁寧に説明してくれて安心できました。色味も思った通り。星5にしなかったのは席の間隔が少し狭く感じたためです。",
    cats: ["技術", "接客", "店内環境"], emotion: "positive",
    reply: "あや様、初めてのカラーでご来店いただきありがとうございました。事前のご説明で安心していただけたとのこと、何よりです。席の間隔のご指摘も真摯に受け止め、今後の改善に活かしてまいります。",
    risk: false, status: "pending",
  },
  {
    id: "r4", rating: 1, name: "Y. T.", date: "2026/05/05",
    body: "希望と違う色にされた上に、料金が事前説明より3000円高くなっていました。事前にきちんと説明してほしかったです。",
    cats: ["価格", "技術", "クレーム", "要人間対応"], emotion: "negative",
    reply: "Y.T.様、この度は施術内容と料金についてご期待に添えず、また事前のご説明が不十分であり大変申し訳ございませんでした。料金の差額分につきましては店舗より直接ご連絡させていただきたく、お手数ですがLumo表参道までご連絡をお願いいたします。",
    risk: true, riskReason: "価格・施術効果に関わるクレーム。返金/補償の判断は人間対応が必要です。",
    status: "pending",
  },
  {
    id: "r5", rating: 5, name: "Hanako", date: "2026/05/04",
    body: "海外からの観光で訪問しました。英語で対応いただけて助かりました。スタイリストさんも親切で素敵な体験でした。",
    cats: ["接客", "多言語対応", "観光客"], emotion: "positive",
    reply: "Hanako様、ご来店ありがとうございました。海外からのご訪問とのこと、東京での思い出のひとつにしていただけたなら大変嬉しく思います。またのご来店を心よりお待ちしております。",
    risk: false, status: "approved",
  },
];

const ReviewReply = () => {
  const [list, setList] = useLocalState("dso:reviews", REVIEWS);
  const [selectedId, setSelectedId] = useState("r2");
  const [filter, setFilter] = useState("pending");
  const [catFilter, setCatFilter] = useState(null);
  const [editingDraft, setEditingDraft] = useState(false);
  const [draftText, setDraftText] = useState(REVIEWS.find(r => r.id === "r2").reply);

  const selected = list.find(r => r.id === selectedId);
  useEffect(() => {
    setDraftText(selected?.reply || "");
    setEditingDraft(false);
  }, [selectedId]);

  const filtered = list.filter(r => {
    if (filter === "pending")  return r.status === "pending";
    if (filter === "risk")     return r.risk;
    if (filter === "approved") return r.status === "approved";
    if (filter === "negative") return r.rating <= 3;
    if (catFilter) return r.cats.includes(catFilter);
    return true;
  }).filter(r => !catFilter || r.cats.includes(catFilter));

  const approve = () => {
    setList(prev => prev.map(r => r.id === selectedId ? { ...r, status: "approved", reply: draftText } : r));
    const next = list.find(r => r.id !== selectedId && r.status === "pending");
    if (next) setSelectedId(next.id);
  };
  const requestRevise = () => {
    alert("オーナーへ修正依頼を送信します（デモ）");
  };

  return (
    <div style={{ display: "flex", height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)" }}>
      <Sidebar active="rev" />
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <TopBar
          sub="運用 / Reviews"
          title="口コミ分析・返信案"
          right={
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>店舗:</span>
              <button className="tc-btn tc-btn-secondary tc-btn-sm">Salon Lumo 表参道 ▾</button>
              <button className="tc-btn tc-btn-secondary tc-btn-sm">{I.sparkle} 一括AI生成</button>
            </div>
          }
        />
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* Filter rail */}
          <div style={{
            width: 220, flex: "0 0 220px", borderRight: "1px solid var(--line)",
            background: "var(--surface-2)", padding: 16, overflow: "auto",
          }} className="tc-scroll">
            <div className="tc-side-section" style={{ padding: 0, marginBottom: 8 }}>表示</div>
            {[
              ["pending", "返信待ち", list.filter(r => r.status === "pending").length],
              ["risk", "要確認", list.filter(r => r.risk).length],
              ["negative", "低評価のみ", list.filter(r => r.rating <= 3).length],
              ["approved", "返信済み", list.filter(r => r.status === "approved").length],
              ["all", "すべて", list.length],
            ].map(([k, l, n]) => (
              <button key={k} onClick={() => setFilter(k)} style={{
                display: "flex", alignItems: "center", width: "100%",
                padding: "8px 10px", border: "none",
                background: filter === k ? "var(--p-50)" : "transparent",
                color: filter === k ? "var(--p-700)" : "var(--ink-2)",
                borderRadius: 8, cursor: "pointer",
                fontSize: 12.5, fontWeight: filter === k ? 700 : 500,
                marginBottom: 2, textAlign: "left",
              }}>
                <span>{l}</span>
                <span className="tc-num" style={{ marginLeft: "auto", fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>{n}</span>
              </button>
            ))}
            <div className="tc-side-section" style={{ padding: 0, marginTop: 18, marginBottom: 8 }}>カテゴリ</div>
            {catFilter && (
              <button onClick={() => { setCatFilter(null); setFilter("all"); }} style={{
                display: "flex", alignItems: "center", width: "100%", padding: "6px 10px",
                border: "none", background: "var(--warn-bg)", color: "#7A5418", borderRadius: 6,
                fontSize: 12, fontWeight: 700, cursor: "pointer", marginBottom: 4, gap: 6,
              }}>× フィルタ解除</button>
            )}
            {["接客","技術","価格","待ち時間","清潔感","予約","クレーム","多言語対応"].map(c => {
              const cnt = list.filter(r => r.cats.includes(c)).length;
              return (
                <button key={c} onClick={() => { setCatFilter(catFilter === c ? null : c); setFilter(catFilter === c ? "pending" : "all"); }} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  width: "100%", padding: "6px 10px", fontSize: 12,
                  color: catFilter === c ? "var(--p-700)" : "var(--ink-2)",
                  background: catFilter === c ? "var(--p-50)" : "transparent",
                  border: "none", cursor: "pointer", borderRadius: 6, textAlign: "left",
                }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ width: 8, height: 8, background: catFilter === c ? "var(--p-500)" : "var(--p-200)", borderRadius: 2 }} />
                    {c}
                  </span>
                  <span className="tc-num" style={{ fontSize: 11, color: "var(--muted-2)" }}>{cnt}</span>
                </button>
              );
            })}
          </div>

          {/* List column */}
          <div style={{
            width: 360, flex: "0 0 360px", borderRight: "1px solid var(--line)",
            background: "var(--surface)", overflow: "auto",
          }} className="tc-scroll">
            <div style={{ position: "sticky", top: 0, background: "var(--surface)", borderBottom: "1px solid var(--line)", padding: "12px 16px", display: "flex", alignItems: "center", gap: 8, zIndex: 1 }}>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{filtered.length} 件</span>
              <span style={{ fontSize: 11.5, color: "var(--muted)" }}>新しい順</span>
              <button className="tc-btn tc-btn-ghost tc-btn-xs" style={{ marginLeft: "auto" }}>{I.filter} 並び替え</button>
            </div>
            {filtered.map(r => (
              <button key={r.id} onClick={() => setSelectedId(r.id)} style={{
                width: "100%", textAlign: "left",
                padding: "14px 16px", border: "none",
                background: selectedId === r.id ? "var(--p-50)" : "transparent",
                borderLeft: selectedId === r.id ? "3px solid var(--p-500)" : "3px solid transparent",
                borderBottom: "1px solid var(--line)",
                cursor: "pointer", display: "block",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <Stars value={r.rating} size={12} />
                  <span style={{ fontSize: 12, fontWeight: 600 }}>{r.name}</span>
                  <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--muted)" }}>{r.date.slice(5)}</span>
                </div>
                <div style={{ fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.55, marginBottom: 8,
                  display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
                }}>{r.body}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {r.cats.slice(0, 3).map(c => (
                    <span key={c} style={{
                      padding: "2px 7px", fontSize: 10, fontWeight: 600,
                      background: "var(--bg-soft)", borderRadius: 999, color: "var(--ink-2)",
                    }}>{c}</span>
                  ))}
                  {r.risk && <span className="tc-risk-chip">要確認</span>}
                  {r.status === "approved" && <span className="tc-badge tc-badge-ok">返信済み</span>}
                </div>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="tc-scroll" style={{ flex: 1, overflow: "auto", padding: 24, background: "var(--surface-2)" }}>
            {selected && <ReviewDetail r={selected}
              draft={draftText} setDraft={setDraftText}
              editing={editingDraft} setEditing={setEditingDraft}
              onApprove={approve} onRevise={requestRevise} />}
          </div>
        </div>
      </div>
    </div>
  );
};

const ReviewDetail = ({ r, draft, setDraft, editing, setEditing, onApprove, onRevise }) => (
  <div style={{ maxWidth: 760, margin: "0 auto" }}>
    {/* Original review */}
    <div className="tc-card" style={{ padding: 22, marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <div className="tc-avatar" style={{ width: 38, height: 38, fontSize: 13 }}>
          {r.name.slice(0, 1)}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>{r.name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 2 }}>
            <Stars value={r.rating} size={13} />
            <span style={{ fontSize: 12, color: "var(--muted)" }}>{r.date}</span>
            <span style={{ fontSize: 11, color: "var(--muted)" }}>· Google マップ</span>
          </div>
        </div>
        {r.status === "approved"
          ? <span className="tc-badge tc-badge-ok">返信済み</span>
          : <span className="tc-badge tc-badge-warn">返信待ち</span>}
      </div>
      <p style={{ fontSize: 14, lineHeight: 1.85, color: "var(--ink)", margin: 0 }}>{r.body}</p>
      {/* Auto category */}
      <div style={{ display: "flex", gap: 14, marginTop: 18, paddingTop: 16, borderTop: "1px dashed var(--line-2)" }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600, marginBottom: 6 }}>自動カテゴリ分類</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {r.cats.map(c => (
              <span key={c} style={{
                padding: "4px 10px", fontSize: 11.5, fontWeight: 600,
                background: c === "クレーム" || c === "要人間対応" ? "var(--risk-bg)" : "var(--p-50)",
                color: c === "クレーム" || c === "要人間対応" ? "#802F26" : "var(--p-700)",
                borderRadius: 999,
              }}>{c}</span>
            ))}
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600, marginBottom: 6 }}>感情分析</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{
              padding: "4px 10px", borderRadius: 999, fontSize: 11.5, fontWeight: 700,
              background: r.emotion === "positive" ? "var(--p-50)" : "var(--risk-bg)",
              color: r.emotion === "positive" ? "var(--p-700)" : "#802F26",
            }}>{r.emotion === "positive" ? "肯定的" : "否定的"}</span>
            <div className="tc-meter" style={{ flex: 1 }}>
              <span style={{
                width: r.emotion === "positive" ? "82%" : "18%",
                background: r.emotion === "positive" ? "var(--p-500)" : "#C8634F",
              }} />
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Risk banner */}
    {r.risk && (
      <div style={{
        padding: "14px 16px", marginBottom: 14,
        background: "#FFF6F2", border: "1px solid #F2C9BE", borderRadius: 12,
        display: "flex", gap: 12, alignItems: "flex-start",
      }}>
        <span style={{ color: "#C45B4A", flex: "0 0 auto", marginTop: 2 }}>{I.warn}</span>
        <div style={{ fontSize: 12.5, color: "#7A2A1F", lineHeight: 1.7, flex: 1 }}>
          <b>要確認：</b>{r.riskReason}<br />
          <span style={{ color: "#9B463A", fontWeight: 500 }}>※ 価格・施術効果・クレーム・個人情報・医療/美容表現は必ずオーナー確認の上で公開してください。</span>
        </div>
      </div>
    )}

    {/* AI reply draft */}
    <div className="tc-card" style={{ padding: 22 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <span style={{ width: 22, height: 22, borderRadius: 6, background: "var(--p-50)", color: "var(--p-600)", display: "grid", placeItems: "center" }}>
          {React.cloneElement(I.sparkle, { size: 13 })}
        </span>
        <div style={{ fontSize: 14, fontWeight: 700 }}>AI返信案</div>
        <span className="tc-badge tc-badge-mute">人間確認待ち</span>
        <button className="tc-btn tc-btn-ghost tc-btn-xs" style={{ marginLeft: "auto" }} onClick={() => setEditing(e => !e)}>
          {editing ? "プレビュー" : <>{I.edit} 編集する</>}
        </button>
        <button className="tc-btn tc-btn-ghost tc-btn-xs">別案を生成</button>
      </div>

      {editing ? (
        <textarea value={draft} onChange={e => setDraft(e.target.value)} style={{
          width: "100%", minHeight: 160, padding: 14, fontSize: 13.5, lineHeight: 1.85,
          border: "1px solid var(--p-300)", borderRadius: 10,
          background: "var(--surface)", color: "var(--ink)",
          fontFamily: "var(--font-jp)", outline: "none",
          boxShadow: "0 0 0 3px var(--p-50)",
          resize: "vertical",
        }} />
      ) : (
        <div style={{
          padding: 14, background: "var(--p-50)", borderRadius: 10,
          border: "1px dashed var(--p-200)",
          fontSize: 13.5, lineHeight: 1.85, color: "var(--ink-2)",
          whiteSpace: "pre-wrap",
        }}>{draft}</div>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14, fontSize: 11, color: "var(--muted)" }}>
        <span>文字数: {draft.length}</span>
        <span>·</span>
        <span>トーン: 丁寧 / ですます調</span>
        <span>·</span>
        <span>NGワードチェック: 通過</span>
        <button className="tc-btn tc-btn-ghost tc-btn-xs" style={{ marginLeft: "auto" }}>履歴 (3)</button>
      </div>

      {/* Actions */}
      <div style={{
        marginTop: 18, paddingTop: 16, borderTop: "1px solid var(--line)",
        display: "flex", gap: 10, alignItems: "center",
      }}>
        <button className="tc-btn tc-btn-secondary" onClick={onRevise}>修正をオーナーへ依頼</button>
        <button className="tc-btn tc-btn-secondary">下書き保存</button>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 11.5, color: "var(--muted)", marginRight: 4 }}>
          {r.risk ? "オーナー承認後に公開" : "確認後すぐ公開"}
        </span>
        <button className="tc-btn tc-btn-primary" onClick={onApprove}>
          {r.risk ? "オーナー確認へ送る" : "承認して返信"} {I.arrowR}
        </button>
      </div>
    </div>
  </div>
);

window.ReviewReply = ReviewReply;
