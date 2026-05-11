// @ts-nocheck
"use client";
import { useState, useEffect, cloneElement } from "react";
import TopBar from "../../../_components/TopBar";
import Stars from "../../../_components/Stars";
import { I } from "../../../_components/icons";

// Shown while real data is loading or when DB is empty
const DEMO_REVIEWS = [
  {
    id: "demo-r1", rating: 5, authorName: "田中 美咲", postedAt: "2026/05/08",
    body: "担当の方の提案がとても丁寧で、なりたいイメージを引き出してくれました。仕上がりも大満足です。次回も指名で予約させていただきます！",
    categories: ["接客", "技術", "再来店意向"], sentiment: "positive",
    reply: { id: "demo-rp1", body: "田中様、嬉しいお言葉をありがとうございます。またのご来店を心よりお待ちしております。", state: "owner_approved" },
    _demo: true,
  },
  {
    id: "demo-r2", rating: 2, authorName: "K. M.", postedAt: "2026/05/07",
    body: "予約時間の20分後にようやく案内されました。混雑しているのは分かりますが、声かけが一切無かったのは残念です。",
    categories: ["待ち時間", "接客"], sentiment: "negative",
    reply: { id: "demo-rp2", body: "K.M.様、お待たせしてしまい誠に申し訳ございませんでした。混雑時の声かけは改善点と捉え、5月より受付対応を見直しております。", state: "ai_generated" },
    risk: true, riskReason: "待ち時間に関するクレーム。改善策の表明を含むため、内容を確認してください。",
    _demo: true,
  },
  {
    id: "demo-r3", rating: 1, authorName: "Y. T.", postedAt: "2026/05/05",
    body: "希望と違う色にされた上に、料金が事前説明より3000円高くなっていました。",
    categories: ["価格", "技術", "クレーム"], sentiment: "negative",
    reply: null,
    risk: true, riskReason: "価格・施術効果に関わるクレーム。返金/補償の判断は人間対応が必要です。",
    _demo: true,
  },
];

export default function ReviewsPage() {
  const [list, setList] = useState(DEMO_REVIEWS);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState("demo-r2");
  const [filter, setFilter] = useState("pending");
  const [catFilter, setCatFilter] = useState(null);
  const [editingDraft, setEditingDraft] = useState(false);
  const [draftText, setDraftText] = useState(DEMO_REVIEWS[1].reply.body);
  const [generating, setGenerating] = useState(false);
  const [approving, setApproving] = useState(false);

  useEffect(() => {
    fetch("/api/reviews")
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (data?.reviews?.length > 0) {
          setList(data.reviews);
          setSelectedId(data.reviews[0].id);
          setDraftText(data.reviews[0].reply?.body ?? "");
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const selected = list.find(r => r.id === selectedId);

  useEffect(() => {
    setDraftText(selected?.reply?.body ?? "");
    setEditingDraft(false);
  }, [selectedId]);

  const isApproved = (r) => {
    const state = r.reply?.state;
    return state === "published" || state === "owner_approved" || state === "operator_reviewed";
  };

  const filtered = list.filter(r => {
    if (catFilter) return (r.categories ?? []).includes(catFilter);
    if (filter === "pending")  return !isApproved(r);
    if (filter === "risk")     return r.risk;
    if (filter === "approved") return isApproved(r);
    if (filter === "negative") return r.rating <= 3;
    return true;
  });

  const generateAIReply = async () => {
    if (!selected || selected._demo) {
      alert("デモデータではAI生成はできません。実際の店舗を接続してください。");
      return;
    }
    setGenerating(true);
    try {
      const res = await fetch("/api/ai/reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviewId: selected.id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "AI生成に失敗しました");
      setList(prev => prev.map(r => r.id === selected.id
        ? { ...r, reply: { id: data.replyId, body: data.text, state: "ai_generated" }, risk: data.hasRisk }
        : r,
      ));
      setDraftText(data.text);
    } catch (err) {
      alert(err.message);
    } finally {
      setGenerating(false);
    }
  };

  const approveReply = async () => {
    if (!selected) return;
    if (selected._demo) {
      setList(prev => prev.map(r => r.id === selected.id
        ? { ...r, reply: { ...(r.reply ?? {}), state: "operator_reviewed", body: draftText } }
        : r,
      ));
      const next = filtered.find(r => r.id !== selected.id && !isApproved(r));
      if (next) setSelectedId(next.id);
      return;
    }
    if (!selected.reply?.id) {
      alert("まず AI 返信案を生成してください。");
      return;
    }
    setApproving(true);
    try {
      const res = await fetch("/api/approvals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetType: "reply", targetId: selected.reply.id, action: "approve" }),
      });
      if (!res.ok) throw new Error((await res.json()).error ?? "承認に失敗しました");
      setList(prev => prev.map(r => r.id === selected.id
        ? { ...r, reply: { ...r.reply, state: "operator_reviewed" } }
        : r,
      ));
      const next = filtered.find(r => r.id !== selected.id && !isApproved(r));
      if (next) setSelectedId(next.id);
    } catch (err) {
      alert(err.message);
    } finally {
      setApproving(false);
    }
  };

  const allCats = [...new Set(list.flatMap(r => r.categories ?? []))].slice(0, 8);

  return (
    <>
      <TopBar
        sub="運用 / Reviews"
        title="口コミ分析・返信案"
        right={
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>店舗:</span>
            <button className="tc-btn tc-btn-secondary tc-btn-sm">Salon Lumo 表参道 ▾</button>
            <button className="tc-btn tc-btn-secondary tc-btn-sm" onClick={generateAIReply} disabled={generating}>
              {cloneElement(I.sparkle, { size: 13 })} {generating ? "生成中…" : "一括AI生成"}
            </button>
          </div>
        }
      />
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Filter rail */}
        <div style={{ width: 220, flex: "0 0 220px", borderRight: "1px solid var(--line)", background: "var(--surface-2)", padding: 16, overflow: "auto" }} className="tc-scroll">
          <div className="tc-side-section" style={{ padding: 0, marginBottom: 8 }}>表示</div>
          {[
            ["pending",  "返信待ち",  list.filter(r => !isApproved(r)).length],
            ["risk",     "要確認",    list.filter(r => r.risk).length],
            ["negative", "低評価のみ",list.filter(r => r.rating <= 3).length],
            ["approved", "返信済み",  list.filter(r => isApproved(r)).length],
            ["all",      "すべて",    list.length],
          ].map(([k, l, n]) => (
            <button key={k} onClick={() => { setFilter(k); setCatFilter(null); }} style={{
              display: "flex", alignItems: "center", width: "100%",
              padding: "8px 10px", border: "none",
              background: filter === k && !catFilter ? "var(--p-50)" : "transparent",
              color: filter === k && !catFilter ? "var(--p-700)" : "var(--ink-2)",
              borderRadius: 8, cursor: "pointer", fontSize: 12.5,
              fontWeight: filter === k && !catFilter ? 700 : 500, marginBottom: 2, textAlign: "left",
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
          {allCats.map(c => {
            const cnt = list.filter(r => (r.categories ?? []).includes(c)).length;
            return (
              <button key={c} onClick={() => { setCatFilter(catFilter === c ? null : c); setFilter("all"); }} style={{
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
        <div style={{ width: 360, flex: "0 0 360px", borderRight: "1px solid var(--line)", background: "var(--surface)", overflow: "auto" }} className="tc-scroll">
          <div style={{ position: "sticky", top: 0, background: "var(--surface)", borderBottom: "1px solid var(--line)", padding: "12px 16px", display: "flex", alignItems: "center", gap: 8, zIndex: 1 }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>{filtered.length} 件</span>
            <span style={{ fontSize: 11.5, color: "var(--muted)" }}>新しい順</span>
            {loading && <span style={{ fontSize: 11, color: "var(--muted)", marginLeft: "auto" }}>読込中…</span>}
          </div>
          {filtered.map(r => (
            <button key={r.id} onClick={() => setSelectedId(r.id)} style={{
              width: "100%", textAlign: "left", padding: "14px 16px", border: "none",
              background: selectedId === r.id ? "var(--p-50)" : "transparent",
              borderLeft: selectedId === r.id ? "3px solid var(--p-500)" : "3px solid transparent",
              borderBottom: "1px solid var(--line)", cursor: "pointer", display: "block",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <Stars value={r.rating} size={12} />
                <span style={{ fontSize: 12, fontWeight: 600 }}>{r.authorName ?? "匿名"}</span>
                <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--muted)" }}>
                  {r.postedAt ? new Date(r.postedAt).toLocaleDateString("ja-JP", { month: "numeric", day: "numeric" }) : ""}
                </span>
              </div>
              <div style={{ fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.55, marginBottom: 8,
                display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {r.body ?? "（本文なし）"}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {(r.categories ?? []).slice(0, 3).map(c => (
                  <span key={c} style={{ padding: "2px 7px", fontSize: 10, fontWeight: 600, background: "var(--bg-soft)", borderRadius: 999, color: "var(--ink-2)" }}>{c}</span>
                ))}
                {r.risk && <span className="tc-risk-chip">要確認</span>}
                {isApproved(r) && <span className="tc-badge tc-badge-ok">返信済み</span>}
              </div>
            </button>
          ))}
        </div>

        {/* Detail panel */}
        <div className="tc-scroll" style={{ flex: 1, overflow: "auto", padding: 24, background: "var(--surface-2)" }}>
          {selected && (
            <ReviewDetail
              r={selected}
              draft={draftText}
              setDraft={setDraftText}
              editing={editingDraft}
              setEditing={setEditingDraft}
              onGenerate={generateAIReply}
              generating={generating}
              onApprove={approveReply}
              approving={approving}
              approved={isApproved(selected)}
            />
          )}
        </div>
      </div>
    </>
  );
}

function ReviewDetail({ r, draft, setDraft, editing, setEditing, onGenerate, generating, onApprove, approving, approved }) {
  const replyState = r.reply?.state;
  const hasReply = !!r.reply?.body;

  return (
    <div style={{ maxWidth: 760, margin: "0 auto" }}>
      <div className="tc-card" style={{ padding: 22, marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <div className="tc-avatar" style={{ width: 38, height: 38, fontSize: 13 }}>{(r.authorName ?? "?").slice(0, 1)}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{r.authorName ?? "匿名"}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 2 }}>
              <Stars value={r.rating} size={13} />
              <span style={{ fontSize: 12, color: "var(--muted)" }}>
                {r.postedAt ? new Date(r.postedAt).toLocaleDateString("ja-JP") : ""}
              </span>
              <span style={{ fontSize: 11, color: "var(--muted)" }}>· {r.channel === "google" ? "Google マップ" : r.channel}</span>
            </div>
          </div>
          {approved
            ? <span className="tc-badge tc-badge-ok">返信済み</span>
            : <span className="tc-badge tc-badge-warn">返信待ち</span>}
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.85, color: "var(--ink)", margin: 0 }}>{r.body ?? "（本文なし）"}</p>
        {(r.categories ?? []).length > 0 && (
          <div style={{ display: "flex", gap: 14, marginTop: 18, paddingTop: 16, borderTop: "1px dashed var(--line-2)" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600, marginBottom: 6 }}>自動カテゴリ分類</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {(r.categories ?? []).map(c => (
                  <span key={c} style={{
                    padding: "4px 10px", fontSize: 11.5, fontWeight: 600, borderRadius: 999,
                    background: c === "クレーム" || c === "要人間対応" ? "var(--risk-bg)" : "var(--p-50)",
                    color: c === "クレーム" || c === "要人間対応" ? "#802F26" : "var(--p-700)",
                  }}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {r.risk && (
        <div style={{ padding: "14px 16px", marginBottom: 14, background: "#FFF6F2", border: "1px solid #F2C9BE", borderRadius: 12, display: "flex", gap: 12, alignItems: "flex-start" }}>
          <span style={{ color: "#C45B4A", flex: "0 0 auto", marginTop: 2 }}>{I.warn}</span>
          <div style={{ fontSize: 12.5, color: "#7A2A1F", lineHeight: 1.7, flex: 1 }}>
            <b>要確認：</b>{r.riskReason ?? "リスク表現が検出されました。"}<br />
            <span style={{ color: "#9B463A", fontWeight: 500 }}>※ 価格・施術効果・クレーム・個人情報・医療/美容表現は必ずオーナー確認の上で公開してください。</span>
          </div>
        </div>
      )}

      <div className="tc-card" style={{ padding: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <span style={{ width: 22, height: 22, borderRadius: 6, background: "var(--p-50)", color: "var(--p-600)", display: "grid", placeItems: "center" }}>
            {cloneElement(I.sparkle, { size: 13 })}
          </span>
          <div style={{ fontSize: 14, fontWeight: 700 }}>AI返信案</div>
          {replyState && (
            <span className={`tc-badge tc-badge-${approved ? "ok" : "warn"}`}>
              {approved ? "承認済み" : replyState === "ai_generated" ? "人間確認待ち" : "オーナー確認中"}
            </span>
          )}
          {hasReply && (
            <button className="tc-btn tc-btn-ghost tc-btn-xs" style={{ marginLeft: "auto" }} onClick={() => setEditing(e => !e)}>
              {editing ? "プレビュー" : <>{I.edit} 編集する</>}
            </button>
          )}
          {!hasReply && (
            <button className="tc-btn tc-btn-secondary tc-btn-sm" style={{ marginLeft: "auto" }} onClick={onGenerate} disabled={generating}>
              {cloneElement(I.sparkle, { size: 12 })} {generating ? "生成中…" : "AI で生成"}
            </button>
          )}
          {hasReply && (
            <button className="tc-btn tc-btn-ghost tc-btn-xs" onClick={onGenerate} disabled={generating}>
              {generating ? "生成中…" : "別案を生成"}
            </button>
          )}
        </div>

        {hasReply ? (
          editing ? (
            <textarea value={draft} onChange={e => setDraft(e.target.value)} style={{
              width: "100%", minHeight: 160, padding: 14, fontSize: 13.5, lineHeight: 1.85,
              border: "1px solid var(--p-300)", borderRadius: 10,
              background: "var(--surface)", color: "var(--ink)",
              fontFamily: "var(--font-jp)", outline: "none",
              boxShadow: "0 0 0 3px var(--p-50)", resize: "vertical",
            }} />
          ) : (
            <div style={{ padding: 14, background: "var(--p-50)", borderRadius: 10, border: "1px dashed var(--p-200)", fontSize: 13.5, lineHeight: 1.85, color: "var(--ink-2)", whiteSpace: "pre-wrap" }}>
              {draft}
            </div>
          )
        ) : (
          <div style={{ padding: "40px 16px", textAlign: "center", color: "var(--muted)", fontSize: 13 }}>
            {cloneElement(I.sparkle, { size: 28 })}<br />
            <span style={{ display: "block", marginTop: 10 }}>「AI で生成」ボタンで返信案を作成します</span>
          </div>
        )}

        {hasReply && (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14, fontSize: 11, color: "var(--muted)" }}>
              <span>文字数: {draft.length}</span>
              <span>·</span>
              <span>NGワードチェック: {r.risk ? "要確認" : "通過"}</span>
            </div>
            {!approved && (
              <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid var(--line)", display: "flex", gap: 10, alignItems: "center" }}>
                <button className="tc-btn tc-btn-secondary" onClick={() => alert("修正依頼を送信します（準備中）")}>修正をオーナーへ依頼</button>
                <div style={{ flex: 1 }} />
                <span style={{ fontSize: 11.5, color: "var(--muted)", marginRight: 4 }}>
                  {r.risk ? "オーナー承認後に公開" : "確認後すぐ公開"}
                </span>
                <button className="tc-btn tc-btn-primary" onClick={onApprove} disabled={approving}>
                  {approving ? "処理中…" : r.risk ? "オーナー確認へ送る" : "承認して返信"} {I.arrowR}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
