// 業種別テンプレート選択画面

const TEMPLATES = [
  { id: "salon", name: "美容室", icon: "scissors", color: "#2C6B49", desc: "カット/カラー/パーマを中心に、技術と接客の両軸で運用",
    freq: "月24本（Google 8 / IG 12 / LINE 4）",
    kpi: ["新規予約数", "指名率", "口コミ★4以上比率"],
    review: ["接客", "技術", "価格", "待ち時間"],
    careful: ["施術効果の保証表現", "他店比較", "医療美容に近い表現"],
    content: ["スタイリスト紹介", "ビフォーアフター", "季節のスタイル"],
    report: ["閲覧数", "新規口コミ", "返信率", "投稿数"],
    primary: true },
  { id: "nail", name: "ネイル / アイラッシュ", icon: "sparkle", color: "#A53A78", desc: "視覚的訴求が強い業種。ビジュアル更新頻度を重視",
    freq: "月20本（IG中心）", kpi: ["指名予約率", "リピート率"], review: ["接客", "デザイン", "持ち", "予約"],
    careful: ["効果保証", "アレルギー表現"], content: ["デザインギャラリー", "新作紹介"],
    report: ["写真クリック", "新規口コミ", "保存数"] },
  { id: "este", name: "エステ / リラクゼーション", icon: "sparkle", color: "#7A4FA3", desc: "信頼感と効果説明のバランスが鍵",
    freq: "月16本", kpi: ["新規来店", "コース継続率"], review: ["効果", "接客", "店内環境"],
    careful: ["効果・痩身保証", "医療類似表現", "ビフォーアフター"], content: ["コース紹介", "セラピスト紹介"],
    report: ["閲覧数", "問合せ", "新規口コミ"] },
  { id: "seitai", name: "整体 / マッサージ", icon: "user", color: "#3A5A78", desc: "症状訴求を控え、生活改善文脈で運用",
    freq: "月12本", kpi: ["新規来店", "再来率"], review: ["技術", "接客", "効果実感"],
    careful: ["治療・治癒表現", "医療類似表現"], content: ["施術メニュー", "院長紹介"],
    report: ["電話", "予約", "新規口コミ"] },
  { id: "gym", name: "パーソナルジム", icon: "user", color: "#B5832D", desc: "成果と挫折防止を両軸に発信",
    freq: "月20本", kpi: ["体験予約", "継続率"], review: ["効果", "トレーナー", "施設"],
    careful: ["体重・成果保証", "ビフォーアフター"], content: ["お客様の声", "トレーニング解説"],
    report: ["体験申込", "Web流入"] },
  { id: "trim", name: "トリミングサロン", icon: "scissors", color: "#3A6EBF", desc: "犬種別ノウハウと飼い主の安心感を発信",
    freq: "月12本", kpi: ["新規予約", "リピート"], review: ["仕上がり", "接し方", "店内"],
    careful: ["健康問題への踏み込み"], content: ["カット例", "犬種別アドバイス"],
    report: ["新規口コミ", "電話"] },
  { id: "cafe", name: "観光地飲食店 / カフェ", icon: "store", color: "#06A12C", desc: "観光客向けと地元客向けの両軸を分けて運用",
    freq: "月30本", kpi: ["来店数", "外国人比率"], review: ["味", "接客", "待ち時間"],
    careful: ["アレルギー表記", "原材料"], content: ["新メニュー", "季節限定"],
    report: ["経路検索", "外国人検索"] },
  { id: "bakery", name: "ベーカリー / スイーツ", icon: "store", color: "#C99136", desc: "新作・季節限定の即時発信が中心",
    freq: "月24本", kpi: ["平日来店", "新作売上"], review: ["味", "鮮度", "雰囲気"],
    careful: ["アレルギー", "原産地"], content: ["新作", "焼き上がり時刻"],
    report: ["保存数", "経路検索"] },
  { id: "miyage", name: "土産物店", icon: "store", color: "#A9762A", desc: "観光導線とインバウンド多言語が鍵",
    freq: "月16本", kpi: ["来店数", "外国人比率"], review: ["品揃え", "接客", "案内"],
    careful: ["原材料", "輸出規制対象"], content: ["定番紹介", "季節商品"],
    report: ["多言語ページPV", "経路検索"] },
  { id: "exp", name: "体験型店舗（着物・ものづくり）", icon: "sparkle", color: "#7A4FA3", desc: "予約導線と当日案内を重視",
    freq: "月18本", kpi: ["体験予約", "外国人比率"], review: ["体験内容", "案内", "予約"],
    careful: ["所要時間の誤認", "サイズ・年齢制限"], content: ["体験プラン", "お客様の声"],
    report: ["予約", "外国人検索"] },
];

const Templates = () => {
  const [selected, setSelected] = useState("salon");
  const tpl = TEMPLATES.find(t => t.id === selected);
  return (
    <div style={{ display: "flex", height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)" }}>
      <Sidebar active="tpl" />
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <TopBar
          sub="設定 / Templates"
          title="業種別運用テンプレート"
          right={<button className="tc-btn tc-btn-primary tc-btn-sm">このテンプレートで店舗を作成</button>}
        />
        <div className="tc-scroll" style={{ flex: 1, overflow: "auto", padding: 24 }}>
          <div style={{ marginBottom: 18 }}>
            <h2 style={{ fontSize: 18, margin: 0 }}>店舗の業種を選んでください</h2>
            <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>
              業種ごとに、推奨投稿頻度・重要KPI・口コミカテゴリ・注意すべき表現があらかじめ設定されています。
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 22 }}>
            {TEMPLATES.map(t => (
              <button key={t.id} onClick={() => setSelected(t.id)} style={{
                padding: 16, textAlign: "left", border: selected === t.id ? "1.5px solid var(--p-500)" : "1px solid var(--line)",
                borderRadius: 12, background: selected === t.id ? "var(--p-50)" : "var(--surface)",
                cursor: "pointer", position: "relative",
                boxShadow: selected === t.id ? "0 4px 14px rgba(45,122,85,.12)" : "var(--sh-1)",
              }}>
                {t.primary && <span style={{
                  position: "absolute", top: 10, right: 10,
                  fontSize: 9.5, fontWeight: 700, letterSpacing: ".06em",
                  background: "var(--p-700)", color: "#fff", borderRadius: 999, padding: "2px 7px",
                }}>第一優先</span>}
                <div style={{
                  width: 36, height: 36, borderRadius: 9,
                  background: t.color + "1A", color: t.color,
                  display: "grid", placeItems: "center",
                }}>{React.cloneElement(I[t.icon] || I.store, { size: 18 })}</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 12, lineHeight: 1.4 }}>{t.name}</div>
                <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4, lineHeight: 1.5,
                  display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                  {t.desc}
                </div>
              </button>
            ))}
          </div>

          {/* Detail */}
          {tpl && (
            <div className="tc-card" style={{ padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: tpl.color + "1A", color: tpl.color,
                  display: "grid", placeItems: "center",
                }}>{React.cloneElement(I[tpl.icon] || I.store, { size: 22 })}</div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{tpl.name}</div>
                  <div style={{ fontSize: 12.5, color: "var(--muted)" }}>{tpl.desc}</div>
                </div>
                <span className="tc-badge tc-badge-mute" style={{ marginLeft: "auto" }}>テンプレート ID: {tpl.id}</span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                <DetailBlock title="推奨投稿頻度" content={tpl.freq} />
                <DetailBlock title="重要KPI" tags={tpl.kpi} tone="ok" />
                <DetailBlock title="よくある口コミカテゴリ" tags={tpl.review} tone="info" />
                <DetailBlock title="注意すべき表現" tags={tpl.careful} tone="risk" />
                <DetailBlock title="推奨コンテンツ" tags={tpl.content} tone="mute" />
                <DetailBlock title="月次レポート項目" tags={tpl.report} tone="mute" />
              </div>

              <div style={{
                marginTop: 22, padding: 16,
                background: "var(--p-50)", borderRadius: 12,
                border: "1px solid var(--p-100)",
                display: "flex", alignItems: "center", gap: 14,
              }}>
                <span style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: "var(--p-500)", color: "#fff",
                  display: "grid", placeItems: "center",
                }}>{React.cloneElement(I.sparkle, { size: 16 })}</span>
                <div style={{ flex: 1, fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.7 }}>
                  このテンプレートを適用すると、自動でNGワード・推奨ハッシュタグ・口コミ分類モデルが店舗に設定されます。
                  運用開始後も自由に調整できます。
                </div>
                <button className="tc-btn tc-btn-primary">このテンプレートで作成 {I.arrowR}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const DetailBlock = ({ title, content, tags, tone = "mute" }) => {
  const cls = `tc-badge tc-badge-${tone}`;
  return (
    <div style={{ padding: 14, background: "var(--surface-2)", borderRadius: 10, border: "1px solid var(--line)" }}>
      <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 700, letterSpacing: ".06em", marginBottom: 8 }}>{title}</div>
      {content && <div style={{ fontSize: 13, color: "var(--ink)", lineHeight: 1.7 }}>{content}</div>}
      {tags && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {tags.map(t => <span key={t} className={cls}>{t}</span>)}
        </div>
      )}
    </div>
  );
};

window.Templates = Templates;
