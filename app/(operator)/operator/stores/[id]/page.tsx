// @ts-nocheck
"use client";
import { use, useState } from "react";
import { cloneElement } from "react";
import { notFound } from "next/navigation";
import TopBar from "../../../../_components/TopBar";
import Ring from "../../../../_components/Ring";
import ScoreRow from "../../../../_components/ScoreRow";
import Stars from "../../../../_components/Stars";
import ChannelChip from "../../../../_components/ChannelChip";
import StatusBadge from "../../../../_components/StatusBadge";
import ImgPh from "../../../../_components/ImgPh";
import { I } from "../../../../_components/icons";

const STORES = [
  { id: "lumo",  name: "Salon Lumo 表参道",  plan: "Standard", industry: "美容室" },
  { id: "atel",  name: "atelier 25 青山",    plan: "Pro",      industry: "美容室" },
  { id: "bloom", name: "Bloom Nail 銀座",    plan: "Light",    industry: "ネイル" },
  { id: "ebina", name: "EBINA SPA 自由が丘", plan: "Standard", industry: "エステ" },
  { id: "seita", name: "整体院 こころ・蒲田", plan: "Light",   industry: "整体" },
  { id: "omote", name: "café omote 鎌倉",   plan: "Pro",      industry: "カフェ" },
  { id: "yukar", name: "湯島ゆかり",         plan: "Pro",      industry: "観光・飲食" },
  { id: "trim",  name: "TRIM dog 中目黒",    plan: "Light",    industry: "トリミング" },
  { id: "kimi",  name: "kimono みやび 浅草", plan: "Standard", industry: "着物レンタル" },
];

export default function StoreDetailPage({ params }) {
  const { id } = use(params);
  const store = STORES.find(s => s.id === id);
  const [tab, setTab] = useState("overview");

  if (!store) notFound();

  return (
    <>
      <TopBar
        sub={`店舗 / ${store.name}`}
        title="店舗詳細"
        right={
          <div style={{ display: "flex", gap: 8 }}>
            <button className="tc-btn tc-btn-secondary tc-btn-sm">{I.ext} 公開ページを見る</button>
            <button className="tc-btn tc-btn-secondary tc-btn-sm">{I.doc} 月次レポート</button>
            <button className="tc-btn tc-btn-primary tc-btn-sm">{cloneElement(I.sparkle, { size: 14 })} AI提案を再生成</button>
          </div>
        }
      />
      <div className="tc-scroll" style={{ flex: 1, overflow: "auto" }}>
        <div style={{ background: "var(--surface)", borderBottom: "1px solid var(--line)", padding: "20px 24px 0" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 18 }}>
            <div style={{
              width: 64, height: 64, borderRadius: 14,
              background: "linear-gradient(135deg, var(--p-100), var(--p-200))",
              display: "grid", placeItems: "center", color: "var(--p-700)",
            }}>{cloneElement(I.scissors, { size: 28, sw: 1.4 })}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <h1 style={{ fontSize: 22, margin: 0, letterSpacing: "-.01em" }}>{store.name}</h1>
                <span className={`tc-badge tc-badge-${store.plan === "Pro" ? "ok" : store.plan === "Standard" ? "info" : "mute"}`}>{store.plan} プラン</span>
                <span className="tc-badge tc-badge-mute">{store.industry}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 12, color: "var(--muted)" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>{I.pin} 東京都渋谷区神宮前3-12-3</span>
                <span>·</span>
                <span>営業中 10:00–20:00</span>
                <span>·</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <Stars value={5} size={11} /> 4.6 / 287件
                </span>
                <span>·</span>
                <span>担当: 佐藤由香, 田島涼</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <Ring value={56} size={64} />
              <div style={{ alignSelf: "center" }}>
                <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>総合スコア</div>
                <div style={{ fontSize: 11, color: "var(--warn)", fontWeight: 700, marginTop: 2 }}>改善余地：高</div>
              </div>
            </div>
          </div>
          <div style={{ marginTop: 16, display: "flex", gap: 0 }}>
            {[
              ["overview", "Overview"],
              ["reviews",  "Reviews"],
              ["posts",    "Posts"],
              ["menu",     "Menu / Services"],
              ["comp",     "Competitors"],
              ["reports",  "Reports"],
              ["set",      "Settings"],
            ].map(([k, l]) => (
              <button key={k} onClick={() => setTab(k)} className={`tc-tab ${tab === k ? "active" : ""}`}
                style={{ background: "transparent", border: "none", borderBottom: "2px solid " + (tab === k ? "var(--p-500)" : "transparent") }}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: 24 }}>
          {tab === "reviews"  && <StoreTabReviews />}
          {tab === "posts"    && <StoreTabPosts />}
          {tab === "menu"     && <StoreTabMenu />}
          {tab === "comp"     && <StoreTabComp />}
          {tab === "reports"  && <StoreTabReports />}
          {tab === "set"      && <StoreTabSettings />}
          {tab === "overview" && (
            <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div className="tc-card" style={{ padding: 20 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>項目別スコア</div>
                    <span style={{ fontSize: 11.5, color: "var(--muted)" }}>更新: 5月10日 09:00</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
                    <ScoreRow label="Googleマップ情報" value={72} />
                    <ScoreRow label="口コミ対応"       value={45} />
                    <ScoreRow label="写真・投稿"       value={38} />
                    <ScoreRow label="予約導線"         value={64} />
                  </div>
                </div>

                <div className="tc-card" style={{ padding: 20 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                    <span style={{ width: 22, height: 22, borderRadius: 6, background: "var(--p-50)", color: "var(--p-600)", display: "grid", placeItems: "center" }}>
                      {cloneElement(I.sparkle, { size: 13 })}
                    </span>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>今月のAI提案</div>
                    <span className="tc-badge tc-badge-mute">5件</span>
                    <span style={{ marginLeft: "auto", fontSize: 11.5, color: "var(--muted)" }}>※ 採用前に運用担当が確認します</span>
                  </div>
                  <div style={{ display: "grid", gap: 8 }}>
                    {[
                      { t: "初回カット＋カラー向けGoogle投稿（週1）", impact: "新規予約 +8〜12% 見込み", chan: "google", state: "下書き" },
                      { t: "スタイリスト紹介投稿（Instagram）",       impact: "プロフィール訪問 +25%",   chan: "insta",  state: "AI生成済み" },
                      { t: "「待ち時間」低評価の返信＋改善策表明",     impact: "口コミスコア +6 見込み",   chan: "google", state: "下書き", risk: true },
                      { t: "雨の日限定 当日予約LINE配信",             impact: "閑散時間帯の埋まり改善",   chan: "line",   state: "下書き" },
                      { t: "施術メニュー説明を初心者向けに書き直し",   impact: "問合せ削減・客単価安定",   chan: "web",    state: "下書き" },
                    ].map((p, i) => (
                      <div key={i} style={{
                        padding: "12px 14px", borderRadius: 10,
                        background: "var(--surface-2)", border: "1px solid var(--line)",
                        display: "flex", gap: 12, alignItems: "center",
                      }}>
                        <ChannelChip id={p.chan} size="sm" />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 600, display: "flex", gap: 8, alignItems: "center" }}>
                            {p.t}
                            {p.risk && <span className="tc-risk-chip">要確認</span>}
                          </div>
                          <div style={{ fontSize: 11.5, color: "var(--p-600)", fontWeight: 600, marginTop: 3 }}>効果見込み：{p.impact}</div>
                        </div>
                        <StatusBadge status={p.state} />
                        <button className="tc-btn tc-btn-secondary tc-btn-xs">編集</button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="tc-card" style={{ padding: 20 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>口コミサマリー（直近30日）</div>
                    <button className="tc-btn tc-btn-ghost tc-btn-xs">口コミ管理を開く {I.arrowR}</button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 24, alignItems: "center" }}>
                    <div style={{ textAlign: "center" }}>
                      <div className="tc-num" style={{ fontSize: 40, fontWeight: 800, lineHeight: 1 }}>4.6</div>
                      <Stars value={5} size={13} />
                      <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>新規 18件</div>
                    </div>
                    <div style={{ display: "grid", gap: 6 }}>
                      {[[5,11,"var(--p-500)"],[4,4,"var(--p-300)"],[3,1,"#D9A23B"],[2,1,"#C99136"],[1,1,"#C8634F"]].map(([star,n,c]) => (
                        <div key={star} style={{ display: "grid", gridTemplateColumns: "30px 1fr 30px", gap: 8, alignItems: "center", fontSize: 11 }}>
                          <span style={{ color: "var(--muted)", fontWeight: 600 }}>{star} ★</span>
                          <div className="tc-meter"><span style={{ width: `${(n/11)*100}%`, background: c }} /></div>
                          <span className="tc-num" style={{ textAlign: "right", color: "var(--ink-2)" }}>{n}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ marginTop: 16, padding: 14, background: "var(--p-50)", borderRadius: 10, border: "1px solid var(--p-100)", fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.7 }}>
                    <b style={{ color: "var(--p-700)" }}>サマリー：</b>担当者の提案力と仕上がりへの満足度が高く評価されています。一方で「待ち時間」「予約変更時の電話対応」への不満が散見され、対応強化が必要です。
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div className="tc-card" style={{ padding: 20 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>承認待ち</div>
                  {[
                    { ch: "insta",  t: "スタイリスト紹介 / KENTA", when: "4/22 19:00公開予定" },
                    { ch: "google", t: "GW営業時間のお知らせ",     when: "4/26公開予定" },
                    { ch: "line",   t: "雨の日 当日予約20%OFF",   when: "配信日未定", risk: true },
                  ].map((a, i) => (
                    <div key={i} style={{ padding: "10px 0", borderTop: i ? "1px dashed var(--line-2)" : "none", display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <ChannelChip id={a.ch} size="sm" />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12.5, fontWeight: 600 }}>{a.t}</div>
                        <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{a.when}</div>
                        {a.risk && <span className="tc-risk-chip" style={{ marginTop: 4 }}>条件確認</span>}
                      </div>
                    </div>
                  ))}
                  <button className="tc-btn tc-btn-secondary tc-btn-sm" style={{ width: "100%", justifyContent: "center", marginTop: 12 }}>
                    オーナーへ承認リマインドを送る
                  </button>
                </div>

                <div className="tc-card" style={{ padding: 20 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>競合比較</div>
                  <div style={{ fontSize: 11.5, color: "var(--muted)", marginBottom: 12 }}>表参道エリア・同業 3店舗</div>
                  {[
                    ["hair studio A",  4.7, 412, 12, true],
                    ["omotesando b.",  4.5, 198,  8, false],
                    ["atelier hair C", 4.4, 156,  6, false],
                  ].map(([n, r, c, p, top], i) => (
                    <div key={i} style={{
                      padding: "10px 0", borderTop: "1px dashed var(--line-2)",
                      display: "grid", gridTemplateColumns: "1fr auto auto auto", gap: 10, alignItems: "center", fontSize: 12,
                    }}>
                      <div>
                        <div style={{ fontWeight: 600 }}>{n}{top && <span style={{ marginLeft: 6, fontSize: 10, color: "var(--p-600)", fontWeight: 700 }}>TOP</span>}</div>
                      </div>
                      <span style={{ color: "var(--muted)" }}><Stars value={Math.floor(r)} size={10} /> {r}</span>
                      <span className="tc-num" style={{ color: "var(--muted)" }}>{c}件</span>
                      <span className="tc-num" style={{ color: "var(--muted)" }}>{p}本/月</span>
                    </div>
                  ))}
                  <div style={{ marginTop: 12, padding: 10, background: "var(--warn-bg)", borderRadius: 8, fontSize: 11.5, color: "#5C4111", lineHeight: 1.6 }}>
                    <b>競合より弱い点：</b> 月間投稿数（0本 vs 平均8.7本）と返信率。
                  </div>
                </div>

                <div className="tc-card" style={{ padding: 20, background: "linear-gradient(180deg, var(--surface), var(--surface-2))" }}>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>4月の月次レポート</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 12 }}>オーナー様への配信準備中</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    <Tile l="マップ閲覧" v="2,847" d="+18%" />
                    <Tile l="経路検索"   v="412"   d="+12%" />
                    <Tile l="電話"       v="89"    d="+9%" />
                    <Tile l="新規口コミ" v="6"     d="+6件" />
                  </div>
                  <button className="tc-btn tc-btn-primary tc-btn-sm" style={{ width: "100%", justifyContent: "center", marginTop: 14 }}>
                    レポートを確認 {I.arrowR}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function Tile({ l, v, d }) {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 8, padding: 10 }}>
      <div style={{ fontSize: 10.5, color: "var(--muted)", fontWeight: 600 }}>{l}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 2 }}>
        <span className="tc-num" style={{ fontSize: 16, fontWeight: 700 }}>{v}</span>
        <span style={{ fontSize: 10.5, color: "var(--p-600)", fontWeight: 700 }}>{d}</span>
      </div>
    </div>
  );
}

function StoreTabReviews() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>口コミ一覧（最新）</div>
      {[
        { name: "田中 美咲", rating: 5, date: "5/8", body: "担当の方の提案がとても丁寧で、なりたいイメージを引き出してくれました。", replied: true },
        { name: "K. M.",    rating: 2, date: "5/7", body: "予約時間の20分後にようやく案内されました。声かけが一切無かったのは残念です。", replied: false, risk: true },
        { name: "あや",      rating: 4, date: "5/6", body: "初めてのカラーでしたが、丁寧に説明してくれて安心できました。", replied: false },
        { name: "Y. T.",    rating: 1, date: "5/5", body: "希望と違う色にされた上に、料金が事前説明より3000円高くなっていました。", replied: false, risk: true },
      ].map((r, i) => (
        <div key={i} className="tc-card" style={{ padding: 16, display: "flex", gap: 14, alignItems: "flex-start" }}>
          <div className="tc-avatar">{r.name.slice(0,1)}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{r.name}</span>
              <Stars value={r.rating} size={11} />
              <span style={{ fontSize: 11, color: "var(--muted)", marginLeft: "auto" }}>{r.date}</span>
            </div>
            <div style={{ fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.6 }}>{r.body}</div>
          </div>
          {r.risk && <span className="tc-risk-chip">要確認</span>}
          {r.replied ? <span className="tc-badge tc-badge-ok">返信済み</span> : <button className="tc-btn tc-btn-secondary tc-btn-xs">返信する</button>}
        </div>
      ))}
    </div>
  );
}

function StoreTabPosts() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>投稿・コンテンツ（今月）</div>
      {[
        { ch: "google", t: "GW営業時間のお知らせ",          date: "5/1",  status: "公開済み" },
        { ch: "insta",  t: "スタイリスト紹介 / KENTA",      date: "5/7",  status: "公開済み" },
        { ch: "google", t: "初回カット＋カラーキャンペーン", date: "5/14", status: "顧客承認待ち" },
        { ch: "line",   t: "雨の日 当日予約20%OFF",         date: "5/17", status: "AI生成済み", risk: true },
        { ch: "insta",  t: "梅雨明けスタイル特集",           date: "5/22", status: "下書き" },
      ].map((p, i) => (
        <div key={i} className="tc-card-flat" style={{ padding: 14, display: "flex", alignItems: "center", gap: 12 }}>
          <ChannelChip id={p.ch} size="sm" />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{p.t}</div>
            <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>公開: {p.date}</div>
          </div>
          {p.risk && <span className="tc-risk-chip">要確認</span>}
          <StatusBadge status={p.status} />
          <button className="tc-btn tc-btn-ghost tc-btn-xs">{I.edit}</button>
        </div>
      ))}
    </div>
  );
}

function StoreTabMenu() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>メニュー・サービス</div>
      {[
        ["カット",             "¥4,400〜",  "30〜45分"],
        ["カラー（ショート）", "¥8,800〜",  "60分"],
        ["カラー（ミディアム）","¥9,900〜", "75分"],
        ["パーマ",             "¥11,000〜", "90分"],
        ["縮毛矯正",           "¥22,000〜", "180分"],
        ["トリートメント",     "¥3,300〜",  "30分"],
      ].map(([name, price, time], i) => (
        <div key={i} className="tc-card-flat" style={{ padding: 14, display: "grid", gridTemplateColumns: "1fr auto auto auto", gap: 14, alignItems: "center" }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>{name}</span>
          <span className="tc-num" style={{ fontSize: 13, fontWeight: 700 }}>{price}</span>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>{time}</span>
          <button className="tc-btn tc-btn-ghost tc-btn-xs">{I.edit}</button>
        </div>
      ))}
      <button className="tc-btn tc-btn-secondary tc-btn-sm" style={{ width: "max-content" }}>{I.plus} メニューを追加</button>
    </div>
  );
}

function StoreTabComp() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ fontSize: 14, fontWeight: 700 }}>競合分析 — 表参道エリア</div>
      <div className="tc-card" style={{ padding: 20, overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--line)" }}>
              {["店舗", "Googleスコア", "口コミ数", "投稿/月", "写真更新", "返信率"].map(h => (
                <th key={h} style={{ padding: "8px 12px", fontWeight: 700, color: "var(--muted)", textAlign: "left" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["Salon Lumo 表参道",    4.6, 287,  0, "低", "42%", true],
              ["hair studio A",        4.7, 412, 12, "高", "88%", false],
              ["omotesando beauty B",  4.5, 198,  8, "中", "65%", false],
              ["atelier hair C",       4.4, 156,  6, "中", "72%", false],
            ].map(([n, r, c, p, ph, rr, isSelf], i) => (
              <tr key={i} style={{ background: isSelf ? "var(--p-50)" : "transparent", borderBottom: "1px solid var(--line)" }}>
                <td style={{ padding: "10px 12px", fontWeight: isSelf ? 700 : 500, color: isSelf ? "var(--p-700)" : "var(--ink)" }}>{n}{isSelf ? " ★" : ""}</td>
                <td style={{ padding: "10px 12px" }}><Stars value={Math.floor(r)} size={10} /> {r}</td>
                <td className="tc-num" style={{ padding: "10px 12px" }}>{c}</td>
                <td className="tc-num" style={{ padding: "10px 12px", color: p === 0 ? "var(--risk)" : "var(--ink)" }}>{p}本</td>
                <td style={{ padding: "10px 12px", color: ph === "低" ? "var(--risk)" : "var(--ink-2)" }}>{ph}</td>
                <td className="tc-num" style={{ padding: "10px 12px" }}>{rr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="tc-card" style={{ padding: 16, background: "var(--warn-bg)", border: "1px solid #EBD9A7" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#7A5418", marginBottom: 8 }}>改善優先度</div>
        <div style={{ display: "grid", gap: 6, fontSize: 12.5, color: "#5C4111" }}>
          <div>1. <b>投稿頻度</b> — 競合平均 8.7本/月に対し現在 0本。Google投稿を週1本から開始。</div>
          <div>2. <b>口コミ返信率</b> — 42% → 目標 80%以上。返信漏れ 18件を優先対応。</div>
          <div>3. <b>写真更新</b> — 直近6ヶ月で新規写真なし。スタイリスト写真を5枚以上追加。</div>
        </div>
      </div>
    </div>
  );
}

function StoreTabReports() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>月次レポート履歴</div>
      {[
        { month: "2026年5月", status: "作成中",   score: null },
        { month: "2026年4月", status: "公開済み", score: 78 },
        { month: "2026年3月", status: "公開済み", score: 71 },
        { month: "2026年2月", status: "公開済み", score: 68 },
      ].map((r, i) => (
        <div key={i} className="tc-card-flat" style={{ padding: 16, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>{r.month}</div>
            <StatusBadge status={r.status} />
          </div>
          {r.score && <Ring value={r.score} size={48} />}
          {r.status === "公開済み" && <button className="tc-btn tc-btn-secondary tc-btn-xs">確認 {I.arrowR}</button>}
          {r.status === "作成中"   && <button className="tc-btn tc-btn-primary tc-btn-xs">作成する</button>}
        </div>
      ))}
    </div>
  );
}

function StoreTabSettings() {
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 720 }}>
      <div style={{ fontSize: 14, fontWeight: 700 }}>店舗設定</div>
      {[
        ["店舗名",      "Salon Lumo 表参道"],
        ["業種",        "美容室"],
        ["住所",        "東京都渋谷区神宮前3-12-3"],
        ["営業時間",    "月〜土 10:00–20:00 / 日・祝 10:00–18:00"],
        ["電話番号",    "03-XXXX-XXXX"],
        ["担当 (運用)", "佐藤 由香、田島 涼"],
        ["プラン",      "Standard (¥58,000/月)"],
      ].map(([l, v], i) => (
        <div key={i} className="tc-card-flat" style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 140, fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{l}</div>
          <div style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{v}</div>
          <button className="tc-btn tc-btn-ghost tc-btn-xs">{I.edit}</button>
        </div>
      ))}
      <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
        <button className="tc-btn tc-btn-secondary tc-btn-sm">NGワード設定</button>
        <button className="tc-btn tc-btn-secondary tc-btn-sm">通知設定</button>
      </div>
    </div>
  );
}
