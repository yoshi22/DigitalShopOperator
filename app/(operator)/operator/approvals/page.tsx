// @ts-nocheck
"use client";
import { useState, useEffect, cloneElement } from "react";
import TopBar from "../../../_components/TopBar";
import ChannelChip from "../../../_components/ChannelChip";
import Stars from "../../../_components/Stars";
import { I } from "../../../_components/icons";

const DEMO_QUEUE = [
  { id: "q1", type: "post",  store: "Salon Lumo 表参道", channel: "insta",  body: "【スタイリスト紹介】本日はKENTAをご紹介！カラーが得意です。お気軽にご相談ください。 #ヘアサロン #表参道", risk: false, createdAt: new Date("2026-05-14"), _demo: true },
  { id: "q2", type: "reply", store: "Salon Lumo 表参道", channel: "google", body: "K.M.様、お待たせしてしまい誠に申し訳ございませんでした。混雑時の声かけを改善中です。", reviewBody: "予約時間の20分後にようやく案内されました。", rating: 2, risk: true, riskFlags: { yakki_law: false, keihyo_law: false, ng_word_hit: false }, createdAt: new Date("2026-05-12"), _demo: true },
  { id: "q3", type: "post",  store: "café omote",       channel: "google", body: "夏メニューが始まりました！コールドブリューコーヒーをご用意しています。ぜひお試しください☕", risk: false, createdAt: new Date("2026-05-11"), _demo: true },
];

export default function ApprovalsPage() {
  const [items, setItems] = useState(DEMO_QUEUE);
  const [loading, setLoading] = useState(true);
  const [processed, setProcessed] = useState([]);
  const [selected, setSelected] = useState("q2");
  const [chFilter, setChFilter] = useState("all");
  const [acting, setActing] = useState(false);

  useEffect(() => {
    fetch("/api/approvals/queue")
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (data?.items?.length > 0) {
          setItems(data.items);
          setSelected(data.items[0].id);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const pending = items.filter(q =>
    !processed.includes(q.id) &&
    (chFilter === "all" || q.channel === chFilter),
  );
  const sel = items.find(q => q.id === selected);

  const act = async (action) => {
    if (!sel) return;
    if (sel._demo) {
      setProcessed(prev => [...prev, sel.id]);
      const next = pending.find(q => q.id !== sel.id);
      if (next) setSelected(next.id);
      return;
    }
    setActing(true);
    try {
      const res = await fetch("/api/approvals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetType: sel.type,
          targetId:   sel.id,
          action,
        }),
      });
      if (!res.ok) throw new Error((await res.json()).error ?? "操作に失敗しました");
      setProcessed(prev => [...prev, sel.id]);
      const next = pending.find(q => q.id !== sel.id);
      if (next) setSelected(next.id);
    } catch (err) {
      alert(err.message);
    } finally {
      setActing(false);
    }
  };

  return (
    <>
      <TopBar sub="Approvals" title="承認待ちキュー"
        right={
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 12.5, color: "var(--muted)" }}>残り <b style={{ color: "var(--warn)" }}>{pending.length}</b> 件</span>
            {loading && <span style={{ fontSize: 11, color: "var(--muted)" }}>読込中…</span>}
          </div>
        }
      />
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* List */}
        <div style={{ width: 340, flex: "0 0 340px", borderRight: "1px solid var(--line)", background: "var(--surface)", display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--line)", display: "flex", gap: 6 }}>
            {["all","google","insta","line"].map(c => (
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
                  <ChannelChip id={q.channel} size="sm" />
                  <span style={{ fontSize: 11, fontWeight: 600, color: "var(--muted)", background: "var(--bg-soft)", padding: "2px 6px", borderRadius: 4 }}>
                    {q.type === "reply" ? "口コミ返信案" : "投稿案"}
                  </span>
                  {q.risk && <span className="tc-risk-chip">要確認</span>}
                  <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--muted)" }}>
                    {q.createdAt ? new Date(q.createdAt).toLocaleDateString("ja-JP", { month: "numeric", day: "numeric" }) : ""}
                  </span>
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 2 }}>{q.store}</div>
                <div style={{ fontSize: 12.5, color: "var(--ink-2)", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                  {q.body}
                </div>
              </button>
            ))}
            {pending.length === 0 && (
              <div style={{ padding: 32, textAlign: "center", color: "var(--muted)", fontSize: 13 }}>
                {cloneElement(I.check, { size: 28, sw: 1.5 })}<br />
                <span style={{ display: "block", marginTop: 12 }}>すべて承認済みです</span>
              </div>
            )}
          </div>
        </div>

        {/* Preview */}
        <div className="tc-scroll" style={{ flex: 1, padding: 28, overflow: "auto", background: "var(--surface-2)" }}>
          {sel && !processed.includes(sel.id) ? (
            <div style={{ maxWidth: 720, margin: "0 auto" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <ChannelChip id={sel.channel} />
                <div style={{ fontSize: 15, fontWeight: 700 }}>
                  {sel.type === "reply" ? "口コミ返信案" : "投稿案"}
                </div>
                {sel.risk && <span className="tc-risk-chip">要確認</span>}
              </div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 16 }}>
                店舗: {sel.store} · {sel.createdAt ? new Date(sel.createdAt).toLocaleDateString("ja-JP") : ""}
              </div>

              {sel.risk && (
                <div style={{ padding: "14px 16px", marginBottom: 16, background: "#FFF6F2", border: "1px solid #F2C9BE", borderRadius: 12, display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span style={{ color: "#C45B4A", flex: "0 0 auto", marginTop: 2 }}>{I.warn}</span>
                  <div style={{ fontSize: 12.5, color: "#7A2A1F", lineHeight: 1.7 }}>
                    <b>要確認：</b>価格・施術効果・クレーム・個人情報・医療/美容表現は必ずオーナー確認の上で公開してください。
                  </div>
                </div>
              )}

              {sel.type === "reply" && sel.reviewBody && (
                <div className="tc-card" style={{ padding: 16, marginBottom: 14, background: "var(--surface-3)" }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "var(--muted)", marginBottom: 8 }}>元の口コミ</div>
                  {sel.rating && <Stars value={sel.rating} size={12} />}
                  <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.7, marginTop: 6 }}>{sel.reviewBody}</div>
                </div>
              )}

              <div className="tc-card" style={{ padding: 22, marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: "var(--muted)", marginBottom: 10 }}>
                  {sel.type === "reply" ? "AI返信案" : "投稿テキスト"}
                </div>
                <div style={{ padding: 14, background: "var(--p-50)", borderRadius: 10, border: "1px dashed var(--p-200)", fontSize: 13.5, lineHeight: 1.85, color: "var(--ink-2)", whiteSpace: "pre-wrap" }}>
                  {sel.body}
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                <button className="tc-btn tc-btn-secondary" onClick={() => act("revise")} disabled={acting}>修正を依頼</button>
                <button className="tc-btn tc-btn-primary" onClick={() => act("approve")} disabled={acting}>
                  {acting ? "処理中…" : <>{I.check} 承認する {I.arrowR}</>}
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", color: "var(--muted)", gap: 12 }}>
              {sel && processed.includes(sel.id)
                ? <><span className="tc-badge tc-badge-ok" style={{ fontSize: 14, padding: "8px 16px" }}>承認済み</span><div style={{ fontSize: 13 }}>この項目は承認されました</div></>
                : <><span style={{ color: "var(--muted-2)" }}>{cloneElement(I.doc, { size: 40, sw: 1 })}</span><div style={{ fontSize: 13 }}>左のリストから確認するアイテムを選択してください</div></>}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
