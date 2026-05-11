// 顧客承認画面 — モバイル (オーナー向け、30秒で判断できるUI)

const APPROVAL_INITIAL = [
  { id: "a1", type: "post", ch: "insta",  t: "スタイリスト紹介 / KENTA",
    preview: "「春の柔らかカラー」が得意なスタイリストKENTA。ご新規様も指名OKです。",
    img: "スタイリスト写真", schedule: "5月14日(水) 19:00", risk: false },
  { id: "a2", type: "reply", ch: "google", t: "低評価への返信案 (★2)",
    review: "予約時間の20分後にようやく案内されました。声かけが一切無かったのは残念です。",
    preview: "K.M.様、お待たせしてしまい申し訳ございませんでした。混雑時の声かけは店舗としても改善点と捉え、5月より受付対応を見直しております。", risk: true,
    riskNote: "待ち時間に関するクレームへの返信です。文面に問題ないかご確認ください。" },
  { id: "a3", type: "campaign", ch: "line", t: "雨の日 当日予約20%OFF",
    preview: "雨の日に当日予約をされたお客様限定で、カラー20%OFFになるキャンペーンです。",
    conditions: ["対象: 当日中の予約のみ", "期間: 6月の梅雨時期", "対象施術: カラー全メニュー"],
    schedule: "5月17日(土) 配信", risk: true,
    riskNote: "割引条件・対象期間にお間違いないかご確認ください。" },
  { id: "a4", type: "menu", ch: "web", t: "施術メニュー説明の書き直し",
    preview: "「カット＋カラー」の説明文を、初めての方向けに分かりやすく書き直しました。",
    diff: { before: "オリジナルカラー剤を使用した高品質カラー施術", after: "髪に優しい薬剤を使い、ご希望のイメージに合わせて色味を調整します。" }, risk: false },
];

const ApprovalMobile = () => {
  const [items, setItems] = useLocalState("dso:approval-queue", APPROVAL_INITIAL);
  const [idx, setIdx] = useState(0);
  const [comment, setComment] = useState("");
  const [done, setDone] = useState(items.length === 0);

  const current = items[idx];
  const remain = items.length;

  const advance = () => {
    const next = items.filter((_, i) => i !== idx);
    setItems(next);
    setComment("");
    if (next.length === 0) setDone(true);
    else if (idx >= next.length) setIdx(0);
  };

  return (
    <IOSDevice width={420} height={900}>
      <div style={{ height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* App header */}
        <div style={{
          padding: "10px 16px 12px", background: "var(--surface)",
          borderBottom: "1px solid var(--line)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="tc-logo-mark" style={{ width: 28, height: 28 }}></span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>Salon Lumo 表参道</div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>本日確認が必要な項目</div>
            </div>
            <button className="tc-btn tc-btn-ghost tc-btn-xs" style={{ padding: 6 }}>{I.bell}</button>
          </div>
        </div>

        {done ? (
          <div style={{ flex: 1, display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
            <div>
              <div style={{
                width: 64, height: 64, borderRadius: "50%",
                background: "var(--p-50)", color: "var(--p-600)",
                display: "grid", placeItems: "center", margin: "0 auto",
              }}>{React.cloneElement(I.check, { size: 32, sw: 2.4 })}</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginTop: 16 }}>本日の確認は完了です</div>
              <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7, marginTop: 8 }}>
                ありがとうございます。<br />承認内容は順次反映されます。
              </div>
              <button className="tc-btn tc-btn-secondary tc-btn-sm" style={{ marginTop: 20 }} onClick={() => { setItems(APPROVAL_INITIAL); setIdx(0); setDone(false); }}>もう一度確認</button>
            </div>
          </div>
        ) : current ? (
          <>
            {/* Progress */}
            <div style={{ padding: "10px 16px 0", display: "flex", gap: 4 }}>
              {Array.from({ length: 4 }).map((_, i) => {
                const total = 4;
                const consumed = total - remain;
                return (
                  <div key={i} style={{
                    flex: 1, height: 3, borderRadius: 2,
                    background: i < consumed ? "var(--p-500)" : i === consumed ? "var(--p-300)" : "var(--bg-soft)",
                  }} />
                );
              })}
            </div>
            <div style={{ padding: "8px 16px 0", display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--muted)" }}>
              <span>残り {remain}件</span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>{React.cloneElement(I.cog, { size: 11 })} 約30秒で完了</span>
            </div>

            <div className="tc-scroll" style={{ flex: 1, overflow: "auto", padding: "12px 14px 0" }}>
              <ApprovalCard item={current} />

              {/* Comment */}
              <div style={{ marginTop: 14 }}>
                <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600, marginBottom: 6 }}>
                  コメント（任意）
                </div>
                <textarea value={comment} onChange={e => setComment(e.target.value)}
                  placeholder="気になる点・修正してほしい箇所があればこちらに" style={{
                  width: "100%", minHeight: 60, padding: 10, fontSize: 13,
                  border: "1px solid var(--line-2)", borderRadius: 10,
                  background: "var(--surface)", fontFamily: "var(--font-jp)",
                  outline: "none", resize: "none",
                }} />
              </div>

              {/* Risk note */}
              {current.risk && (
                <div style={{
                  marginTop: 12, padding: "10px 12px",
                  background: "#FFF6F2", border: "1px solid #F2C9BE", borderRadius: 10,
                  display: "flex", gap: 8, fontSize: 11.5, color: "#7A2A1F", lineHeight: 1.6,
                }}>
                  <span style={{ color: "#C45B4A", flex: "0 0 auto", marginTop: 1 }}>{React.cloneElement(I.warn, { size: 14 })}</span>
                  <div><b>要確認：</b>{current.riskNote}</div>
                </div>
              )}
            </div>

            {/* Action bar */}
            <div style={{
              padding: "10px 14px 14px",
              background: "var(--surface)", borderTop: "1px solid var(--line)",
              display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 8,
            }}>
              <button className="tc-btn tc-btn-secondary" onClick={() => advance("revise")} style={{ justifyContent: "center" }}>
                修正を依頼
              </button>
              <button className="tc-btn tc-btn-primary" onClick={() => advance("approve")} style={{ justifyContent: "center", padding: "12px 16px", fontSize: 14 }}>
                {React.cloneElement(I.check, { size: 16 })} 承認する
              </button>
            </div>
          </>
        ) : null}
      </div>
    </IOSDevice>
  );
};

const ApprovalCard = ({ item }) => {
  const typeLabel = {
    post: "投稿案", reply: "口コミ返信案", campaign: "キャンペーン条件確認", menu: "メニュー変更確認"
  }[item.type];
  return (
    <div className="tc-card" style={{ padding: 0, overflow: "hidden" }}>
      <div style={{ padding: "12px 14px 0", display: "flex", alignItems: "center", gap: 8 }}>
        <ChannelChip id={item.ch} size="sm" />
        <span style={{ fontSize: 10.5, color: "var(--muted)", fontWeight: 600, padding: "2px 8px", background: "var(--bg-soft)", borderRadius: 999 }}>{typeLabel}</span>
        {item.risk && <span className="tc-risk-chip" style={{ marginLeft: "auto" }}>要確認</span>}
      </div>
      <div style={{ padding: "10px 14px 14px" }}>
        <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.5 }}>{item.t}</div>
        {item.schedule && (
          <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}>
            {React.cloneElement(I.cal, { size: 11 })} {item.schedule}
          </div>
        )}

        {/* Type-specific body */}
        {item.type === "post" && (
          <>
            <ImgPh label={item.img} h={140} />
            <div style={{ marginTop: 10, padding: 12, background: "var(--surface-2)", borderRadius: 8, fontSize: 12.5, lineHeight: 1.75, color: "var(--ink-2)" }}>
              {item.preview}
            </div>
          </>
        )}
        {item.type === "reply" && (
          <>
            <div style={{
              marginTop: 10, padding: 12, background: "var(--surface-2)",
              borderRadius: 8, borderLeft: "3px solid var(--muted-2)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                <Stars value={2} size={11} />
                <span style={{ fontSize: 11, color: "var(--muted)" }}>K.M. 様の口コミ</span>
              </div>
              <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.7 }}>{item.review}</div>
            </div>
            <div style={{
              marginTop: 8, padding: 12, background: "var(--p-50)", borderRadius: 8,
              border: "1px dashed var(--p-200)",
              fontSize: 12.5, lineHeight: 1.75, color: "var(--ink-2)",
            }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: "var(--p-700)", marginBottom: 4 }}>返信案</div>
              {item.preview}
            </div>
          </>
        )}
        {item.type === "campaign" && (
          <>
            <div style={{ marginTop: 10, padding: 12, background: "var(--surface-2)", borderRadius: 8, fontSize: 12.5, lineHeight: 1.7, color: "var(--ink-2)" }}>
              {item.preview}
            </div>
            <div style={{ marginTop: 10, padding: 12, background: "var(--warn-bg)", borderRadius: 8, border: "1px solid #EBD9A7" }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: "#7A5418", marginBottom: 6, letterSpacing: ".06em" }}>
                条件をご確認ください
              </div>
              {item.conditions.map((c, i) => (
                <div key={i} style={{ display: "flex", gap: 6, fontSize: 12, color: "#5C4111", padding: "3px 0" }}>
                  <span>·</span>{c}
                </div>
              ))}
            </div>
          </>
        )}
        {item.type === "menu" && (
          <>
            <div style={{ marginTop: 10, fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>変更前</div>
            <div style={{ marginTop: 4, padding: 10, background: "var(--surface-2)", borderRadius: 8, fontSize: 12, color: "var(--muted)", lineHeight: 1.7, textDecoration: "line-through" }}>
              {item.diff.before}
            </div>
            <div style={{ marginTop: 8, fontSize: 11, color: "var(--p-700)", fontWeight: 600 }}>変更後</div>
            <div style={{ marginTop: 4, padding: 10, background: "var(--p-50)", borderRadius: 8, fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.7, border: "1px solid var(--p-100)" }}>
              {item.diff.after}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

window.ApprovalMobile = ApprovalMobile;
