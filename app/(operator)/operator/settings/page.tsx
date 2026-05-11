// @ts-nocheck
"use client";
import { useState } from "react";
import TopBar from "../../../_components/TopBar";
import { I } from "../../../_components/icons";

const NOTIFY_LABELS = [
  "承認待ちが発生したとき",
  "口コミ返信漏れが3日以上のとき",
  "月次レポートが完成したとき",
  "リスクアラートが検出されたとき",
  "競合に大きな変化があったとき",
];

export default function SettingsPage() {
  const [tab, setTab] = useState("profile");
  const [notifyOn, setNotifyOn] = useState([true, true, true, true, false]);

  const tabs = [
    ["profile", "プロフィール"],
    ["notify",  "通知設定"],
    ["ng",      "NGワード"],
    ["api",     "API連携"],
    ["billing", "契約・解約"],
  ];

  return (
    <>
      <TopBar sub="Settings" title="設定" />
      <div className="tc-scroll" style={{ flex: 1, padding: 32, overflow: "auto" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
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
                ["会社名",        "株式会社 Digital Tencho"],
                ["担当者名",      "佐藤 由香"],
                ["メールアドレス", "sato@digital-tencho.jp"],
                ["電話番号",      "03-XXXX-XXXX"],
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
              {NOTIFY_LABELS.map((label, i) => {
                const on = notifyOn[i];
                return (
                  <div key={i} className="tc-card-flat" style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ flex: 1, fontSize: 13 }}>{label}</div>
                    <button onClick={() => setNotifyOn(prev => prev.map((v, j) => j === i ? !v : v))} style={{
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
                <button className="tc-btn tc-btn-sm" style={{ marginTop: 12, background: "transparent", color: "var(--risk)", border: "1px solid #ECC5BF" }}>解約申請</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
