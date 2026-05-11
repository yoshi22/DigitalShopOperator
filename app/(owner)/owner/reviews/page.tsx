// @ts-nocheck
"use client";
import { useState } from "react";
import { cloneElement } from "react";
import { useLocalState } from "../../../_components/useLocalState";
import { I } from "../../../_components/icons";
import ChannelChip from "../../../_components/ChannelChip";
import Stars from "../../../_components/Stars";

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

export default function ReviewsMobilePage() {
  const [approved, setApproved] = useLocalState("dso:mobile-reviews-approved", []);
  const [expanded, setExpanded] = useState(null);

  const pending = MOBILE_REVIEWS.filter(r => !approved.includes(r.id));
  const approvedList = MOBILE_REVIEWS.filter(r => approved.includes(r.id));

  const approve = (id) => setApproved(prev => [...prev, id]);

  return (
    <div style={{ maxWidth: 420, margin: "0 auto", height: "100vh", background: "var(--bg)", fontFamily: "var(--font-jp)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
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
                {cloneElement(I.check, { size: 24, sw: 2.4 })}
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
                      {cloneElement(I.check, { size: 12 })} 承認済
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
  );
}

function MobileReviewCard({ review: r, expanded, onToggle, onApprove }) {
  return (
    <div className="tc-card" style={{ padding: 0, overflow: "hidden", border: r.risk ? "1px solid #F2C9BE" : undefined }}>
      {r.risk && (
        <div style={{ padding: "6px 14px", background: "#FFF3F0", fontSize: 11, color: "#7A2A1F", display: "flex", alignItems: "center", gap: 6, fontWeight: 600 }}>
          {cloneElement(I.warn, { size: 12 })} 低評価口コミ — 要確認
        </div>
      )}
      <div style={{ padding: "12px 14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <Stars value={r.rating} size={12} />
          <span style={{ fontSize: 11.5, color: "var(--muted)" }}>{r.name} 様</span>
          <span style={{ marginLeft: "auto" }}><ChannelChip id={r.ch} size="xs" /></span>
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
              {cloneElement(I.check, { size: 14 })} 承認して投稿
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
