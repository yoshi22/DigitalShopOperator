// LP top page — 店舗デジタル店長AI

const LP = () => {
  return (
    <div style={{ background: "var(--surface)", color: "var(--ink)", overflow: "hidden", position: "relative" }}>
      <LPNav />
      <LPHero />
      <LPLogos />
      <LPProblems />
      <LPSolution />
      <LPHowItWorks />
      <LPFeatures />
      <LPSampleReport />
      <LPIndustries />
      <LPPricing />
      <LPCTA />
      <LPFooter />
    </div>
  );
};

const LPNav = () => (
  <header style={{
    height: 64, padding: "0 40px",
    display: "flex", alignItems: "center", gap: 28,
    borderBottom: "1px solid var(--line)",
    background: "rgba(255,255,255,.85)", backdropFilter: "blur(8px)",
  }}>
    <div className="tc-logo" style={{ fontSize: 16 }}>
      <span className="tc-logo-mark"></span>
      <span>デジタル店長<span style={{ color: "var(--muted)", fontWeight: 500, fontSize: 13, marginLeft: 4 }}>Tencho</span></span>
    </div>
    <nav style={{ display: "flex", gap: 22, marginLeft: 24, fontSize: 13.5, color: "var(--ink-2)" }}>
      <a>サービス</a><a>導入の流れ</a><a>料金</a><a>サンプルレポート</a><a>よくある質問</a>
    </nav>
    <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
      <button className="tc-btn tc-btn-ghost tc-btn-sm">ログイン</button>
      <button className="tc-btn tc-btn-secondary tc-btn-sm">資料請求</button>
      <button className="tc-btn tc-btn-primary tc-btn-sm">無料診断を受ける</button>
    </div>
  </header>
);

const LPHero = () => (
  <section style={{ padding: "72px 40px 56px", position: "relative" }}>
    <div style={{
      position: "absolute", inset: 0, pointerEvents: "none",
      backgroundImage: "radial-gradient(circle at 80% 0%, var(--p-50) 0%, transparent 45%)",
    }} />
    <div style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 56, alignItems: "center", position: "relative" }}>
      <div>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          padding: "6px 12px 6px 8px",
          background: "var(--p-50)", color: "var(--p-700)",
          border: "1px solid var(--p-100)",
          borderRadius: 999, fontSize: 12, fontWeight: 600, marginBottom: 20,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--p-500)" }} />
          美容・サロン / 観光・飲食店向け
        </div>
        <h1 style={{
          fontSize: 46, lineHeight: 1.32, letterSpacing: "-.015em",
          margin: 0, fontWeight: 800,
        }}>
          Googleマップ、口コミ、投稿、メニュー更新。<br />
          店舗の<span style={{ color: "var(--p-600)", textDecoration: "underline", textDecorationColor: "var(--p-200)", textUnderlineOffset: 6, textDecorationThickness: 4 }}>面倒なデジタル運用</span>を、<br />
          AI店長がまとめて支援します。
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.85, color: "var(--ink-2)", marginTop: 24, maxWidth: 560 }}>
          口コミ返信、投稿作成、競合分析、月次レポートまで半自動で運用。
          オーナー様は<b>確認するだけ</b>で、店舗のオンライン集客を継続できます。
        </p>
        <div style={{ display: "flex", gap: 10, marginTop: 28, alignItems: "center" }}>
          <button className="tc-btn tc-btn-primary" style={{ padding: "13px 22px", fontSize: 15 }}>
            無料診断を受ける {I.arrowR}
          </button>
          <button className="tc-btn tc-btn-secondary" style={{ padding: "13px 22px", fontSize: 15 }}>
            サンプルレポートを見る
          </button>
        </div>
        <div style={{ display: "flex", gap: 22, marginTop: 28, fontSize: 12.5, color: "var(--muted)" }}>
          <span>✓ 初期費用0円</span>
          <span>✓ 最短3日で運用開始</span>
          <span>✓ 解約は1ヶ月前通知</span>
        </div>
      </div>

      {/* Hero visual: layered cards */}
      <LPHeroVisual />
    </div>
  </section>
);

const LPHeroVisual = () => (
  <div style={{ position: "relative", height: 480 }}>
    {/* Background card: review + reply */}
    <div className="tc-card" style={{
      position: "absolute", left: 0, top: 32, width: 320, padding: 16,
      boxShadow: "var(--sh-3)", transform: "rotate(-1.5deg)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <Stars value={5} size={13} />
        <span style={{ fontSize: 12, color: "var(--muted)" }}>田中 美咲 さん</span>
      </div>
      <p style={{ fontSize: 12.5, lineHeight: 1.7, color: "var(--ink-2)", margin: 0 }}>
        担当の方の提案がとても丁寧で、なりたいイメージを引き出してくれました。仕上がりも大満足です。
      </p>
      <div style={{ marginTop: 12, padding: 12, background: "var(--p-50)", borderRadius: 10, border: "1px dashed var(--p-200)" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--p-700)", display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <span style={{ width: 14, height: 14 }}>{I.sparkle}</span>AI返信案
        </div>
        <p style={{ fontSize: 12, lineHeight: 1.7, color: "var(--ink-2)", margin: 0 }}>
          田中様、嬉しいお言葉をありがとうございます。仕上がりにご満足いただけて何よりです…
        </p>
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
        <button className="tc-btn tc-btn-secondary tc-btn-xs" style={{ flex: 1, justifyContent: "center" }}>修正</button>
        <button className="tc-btn tc-btn-primary tc-btn-xs" style={{ flex: 1, justifyContent: "center" }}>承認して返信</button>
      </div>
    </div>

    {/* Mid card: monthly report */}
    <div className="tc-card" style={{
      position: "absolute", right: 0, top: 0, width: 300, padding: 18,
      boxShadow: "var(--sh-3)", transform: "rotate(1.5deg)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ fontSize: 11.5, color: "var(--muted)", fontWeight: 600 }}>2026年4月レポート</div>
        <span className="tc-badge tc-badge-ok">公開済み</span>
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Salon Lumo 表参道</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <MiniStat label="マップ閲覧" value="2,847" delta="+18%" />
        <MiniStat label="経路検索" value="412" delta="+12%" />
        <MiniStat label="電話クリック" value="89" delta="+9%" />
        <MiniStat label="新規口コミ" value="6" delta="+6件" />
      </div>
      <div style={{ marginTop: 12, fontSize: 11.5, color: "var(--muted)", lineHeight: 1.6 }}>
        次月の重点：初回クーポン訴求 / スタイリスト紹介
      </div>
    </div>

    {/* Front card: post calendar item */}
    <div className="tc-card" style={{
      position: "absolute", right: 60, bottom: 24, width: 280, padding: 14,
      boxShadow: "var(--sh-3)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <ChannelChip id="insta" size="sm" />
        <span className="tc-badge tc-badge-warn" style={{ marginLeft: "auto" }}>オーナー確認待ち</span>
      </div>
      <ImgPh label="スタイリスト紹介" h={84} />
      <div style={{ fontSize: 12.5, fontWeight: 600, marginTop: 8 }}>
        「春の柔らかカラー」担当 / KENTA
      </div>
      <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>
        4/22 (火) 19:00 公開予定
      </div>
    </div>
  </div>
);

const MiniStat = ({ label, value, delta }) => (
  <div style={{
    background: "var(--surface-2)", borderRadius: 8, padding: "8px 10px",
    border: "1px solid var(--line)",
  }}>
    <div style={{ fontSize: 10.5, color: "var(--muted)", fontWeight: 600 }}>{label}</div>
    <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 2 }}>
      <span className="tc-num" style={{ fontSize: 16, fontWeight: 700 }}>{value}</span>
      <span style={{ fontSize: 10, color: "var(--p-600)", fontWeight: 700 }}>{delta}</span>
    </div>
  </div>
);

const LPLogos = () => (
  <section style={{ padding: "24px 40px 48px" }}>
    <div style={{ textAlign: "center", fontSize: 11.5, color: "var(--muted)", letterSpacing: ".12em", fontWeight: 600, marginBottom: 18 }}>
      導入店舗・運用代行先（一例）
    </div>
    <div style={{
      display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 16,
      maxWidth: 880, margin: "0 auto",
    }}>
      {["Salon Lumo", "atelier 25", "Bloom Nail", "EBINA SPA", "café omote", "湯島ゆかり"].map(n => (
        <div key={n} style={{
          height: 44, borderRadius: 8, background: "var(--bg-soft)",
          display: "grid", placeItems: "center", color: "var(--muted)",
          fontWeight: 600, fontSize: 13, letterSpacing: ".02em",
        }}>{n}</div>
      ))}
    </div>
  </section>
);

const LPProblems = () => {
  const items = [
    { t: "口コミ返信が追いつかない", d: "営業中は手が回らず、低評価への対応が後回しになる。" },
    { t: "Google投稿が止まる", d: "更新が止まると検索順位やマップ露出が下がる。" },
    { t: "メニュー・営業時間がバラバラ", d: "各SNSで情報が違い、お客様からの問い合わせが増える。" },
    { t: "競合の動きがわからない", d: "近隣店舗の写真更新・キャンペーンが追えない。" },
    { t: "数字を見る時間がない", d: "閲覧数や経路検索の効果が分からないまま運用継続。" },
    { t: "外国人のお客様への対応", d: "メニュー・案内の多言語化が手付かず。" },
  ];
  return (
    <section style={{ padding: "72px 40px", background: "var(--bg-soft)" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ fontSize: 12, color: "var(--p-600)", fontWeight: 700, letterSpacing: ".08em", marginBottom: 8 }}>
          こんなお困りごと、ありませんか？
        </div>
        <h2 style={{ fontSize: 32, margin: 0, letterSpacing: "-.01em" }}>
          店舗のオンライン運用、止まっていませんか。
        </h2>
      </div>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16,
        maxWidth: 1080, margin: "0 auto",
      }}>
        {items.map((it, i) => (
          <div key={i} className="tc-card" style={{ padding: 22 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8,
              background: "var(--surface-2)", border: "1px solid var(--line)",
              display: "grid", placeItems: "center",
              color: "var(--ink-2)", fontWeight: 800, fontSize: 13,
            }}>{String(i + 1).padStart(2, "0")}</div>
            <div style={{ fontSize: 15, fontWeight: 700, marginTop: 14 }}>{it.t}</div>
            <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.75, marginTop: 6 }}>{it.d}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

const LPSolution = () => (
  <section style={{ padding: "80px 40px", textAlign: "center" }}>
    <div style={{ fontSize: 12, color: "var(--p-600)", fontWeight: 700, letterSpacing: ".08em" }}>
      デジタル店長 ができること
    </div>
    <h2 style={{ fontSize: 34, margin: "10px 0 14px", letterSpacing: "-.01em" }}>
      作業はAIが、判断はオーナーが。
    </h2>
    <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.85, maxWidth: 640, margin: "0 auto" }}>
      口コミ・投稿・分析の下書きをAIが担当し、運用担当者が確認、最後にオーナー様がスマホで承認。
      作業負担を減らしながら、人の目を通した安心感を残します。
    </p>

    <div style={{
      marginTop: 48, maxWidth: 1040, marginInline: "auto",
      display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12,
      background: "var(--surface)", border: "1px solid var(--line)",
      borderRadius: 16, padding: 18, boxShadow: "var(--sh-2)",
    }}>
      <FlowStep n="01" t="AI生成" desc="口コミ返信案・投稿案・レポートをAIが下書き" tag="自動" />
      <FlowStep n="02" t="人間確認" desc="運用担当が表現・誤情報・リスクをチェック" tag="プロが確認" />
      <FlowStep n="03" t="オーナー承認" desc="スマホで30秒、確認・修正・承認" tag="安心" highlight />
    </div>
  </section>
);

const FlowStep = ({ n, t, desc, tag, highlight }) => (
  <div style={{
    padding: 22, borderRadius: 12,
    background: highlight ? "var(--p-50)" : "var(--surface-2)",
    border: `1px solid ${highlight ? "var(--p-200)" : "var(--line)"}`,
    textAlign: "left",
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span className="tc-num" style={{ fontSize: 12, fontWeight: 800, color: "var(--p-600)" }}>{n}</span>
      <span className={`tc-badge tc-badge-${highlight ? "ok" : "mute"}`}>{tag}</span>
    </div>
    <div style={{ fontSize: 18, fontWeight: 700, marginTop: 10 }}>{t}</div>
    <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.7, marginTop: 6 }}>{desc}</div>
  </div>
);

const LPHowItWorks = () => (
  <section style={{ padding: "72px 40px", background: "var(--bg-soft)" }}>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 64, alignItems: "center", maxWidth: 1100, margin: "0 auto" }}>
      <div>
        <div style={{ fontSize: 12, color: "var(--p-600)", fontWeight: 700, letterSpacing: ".08em", marginBottom: 8 }}>
          導入の流れ
        </div>
        <h2 style={{ fontSize: 30, margin: 0, letterSpacing: "-.01em" }}>
          最短3日で運用開始。<br />お店の負担はほぼありません。
        </h2>
        <div style={{ marginTop: 28, display: "grid", gap: 12 }}>
          {[
            ["1日目", "無料診断とヒアリング", "業種テンプレートを当てて、現状スコアを30分で出します。"],
            ["2日目", "運用方針の確認", "投稿頻度・確認方法・NGワードをすり合わせ。"],
            ["3日目", "運用スタート", "口コミ返信・投稿が動き始めます。月次レポートで成果を確認。"],
          ].map(([d, t, desc], i) => (
            <div key={i} style={{ display: "flex", gap: 14 }}>
              <div style={{
                flex: "0 0 64px",
                fontSize: 12, fontWeight: 700, color: "var(--p-600)",
                paddingTop: 2,
              }}>{d}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{t}</div>
                <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.7, marginTop: 2 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ImgPh label="運用フロー図 / 写真" h={360} />
    </div>
  </section>
);

const LPFeatures = () => {
  const feats = [
    { i: I.google, t: "Googleマップ整備", d: "営業時間・写真・カテゴリ・属性を週次で整備。" },
    { i: I.chat,   t: "口コミ返信", d: "AI下書き → 人間チェック → 24時間以内返信。" },
    { i: I.cal,    t: "投稿運用", d: "Google投稿・Instagram・LINE配信を月12〜30本。" },
    { i: I.layers, t: "メニュー・写真整備", d: "季節メニューや料金改定を反映。多言語化も対応。" },
    { i: I.chart,  t: "競合分析", d: "近隣3店舗の投稿頻度・口コミ動向を月次比較。" },
    { i: I.doc,    t: "月次レポート", d: "閲覧・経路検索・電話・予約を一枚で。次月施策付き。" },
    { i: I.globe,  t: "多言語対応", d: "英・中・韓のメニュー、観光客向け案内文を整備。" },
    { i: I.warn,   t: "リスク監視", d: "誤情報・低評価集中・営業時間ミスを早期検知。" },
  ];
  return (
    <section style={{ padding: "80px 40px" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ fontSize: 12, color: "var(--p-600)", fontWeight: 700, letterSpacing: ".08em", marginBottom: 8 }}>
          提供機能
        </div>
        <h2 style={{ fontSize: 30, margin: 0, letterSpacing: "-.01em" }}>
          店舗のオンライン運用を、まるごと一本化。
        </h2>
      </div>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14,
        maxWidth: 1140, margin: "0 auto",
      }}>
        {feats.map((f, i) => (
          <div key={i} className="tc-card-flat" style={{ padding: 18 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: "var(--p-50)", color: "var(--p-600)",
              display: "grid", placeItems: "center",
            }}>{React.cloneElement(f.i, { size: 17 })}</div>
            <div style={{ fontSize: 14, fontWeight: 700, marginTop: 12 }}>{f.t}</div>
            <div style={{ fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.7, marginTop: 4 }}>{f.d}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

const LPSampleReport = () => (
  <section style={{ padding: "72px 40px", background: "var(--p-700)", color: "#fff", position: "relative", overflow: "hidden" }}>
    <div style={{
      position: "absolute", inset: 0, opacity: .05, pointerEvents: "none",
      backgroundImage: "radial-gradient(circle at 20% 80%, #fff 0, transparent 50%)",
    }} />
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 56, alignItems: "center", maxWidth: 1100, margin: "0 auto", position: "relative" }}>
      <div>
        <div style={{ fontSize: 12, color: "var(--p-200)", fontWeight: 700, letterSpacing: ".08em", marginBottom: 12 }}>
          数字で見る、運用の効果
        </div>
        <h2 style={{ fontSize: 32, margin: 0, letterSpacing: "-.01em", lineHeight: 1.4 }}>
          毎月、施策と成果を<br />一枚のレポートでお届け。
        </h2>
        <p style={{ fontSize: 14.5, lineHeight: 1.85, color: "rgba(255,255,255,.78)", marginTop: 18, maxWidth: 440 }}>
          実施した施策、数字の変化、低評価の主要要因、次月の改善提案までまとめます。
          数字が苦手な方でも読みやすい構成です。
        </p>
        <button className="tc-btn" style={{
          marginTop: 24,
          background: "#fff", color: "var(--p-700)", padding: "12px 18px",
        }}>サンプルレポートを見る {I.arrowR}</button>
      </div>
      <div style={{
        background: "var(--surface)", borderRadius: 16, padding: 22,
        boxShadow: "0 30px 60px rgba(0,0,0,.25)",
        color: "var(--ink)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 11.5, color: "var(--muted)", fontWeight: 600 }}>2026年4月 月次レポート</div>
            <div style={{ fontSize: 17, fontWeight: 700, marginTop: 2 }}>Salon Lumo 表参道</div>
          </div>
          <Ring value={78} size={56} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 12 }}>
          {[
            ["マップ閲覧", "2,847", "+18%"],
            ["経路検索", "412", "+12%"],
            ["電話クリック", "89", "+9%"],
            ["新規口コミ", "6", "+6件"],
          ].map(([l, v, d]) => (
            <div key={l} style={{ background: "var(--surface-2)", borderRadius: 8, padding: 10, border: "1px solid var(--line)" }}>
              <div style={{ fontSize: 10.5, color: "var(--muted)" }}>{l}</div>
              <div className="tc-num" style={{ fontSize: 17, fontWeight: 700, marginTop: 2 }}>{v}</div>
              <div style={{ fontSize: 10.5, color: "var(--p-600)", fontWeight: 700 }}>{d}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14, padding: 14, background: "var(--p-50)", borderRadius: 10, border: "1px solid var(--p-100)" }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--p-700)", marginBottom: 6 }}>次月の重点施策</div>
          <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.7 }}>
            初回カット＋カラー訴求 / スタイリスト紹介投稿 / 雨の日当日予約LINE配信
          </div>
        </div>
      </div>
    </div>
  </section>
);

const LPIndustries = () => (
  <section style={{ padding: "80px 40px" }}>
    <div style={{ textAlign: "center", marginBottom: 40 }}>
      <div style={{ fontSize: 12, color: "var(--p-600)", fontWeight: 700, letterSpacing: ".08em", marginBottom: 8 }}>
        対象業種
      </div>
      <h2 style={{ fontSize: 30, margin: 0, letterSpacing: "-.01em" }}>
        業種ごとに、最適化されたテンプレートで。
      </h2>
    </div>
    <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 24 }}>
      <IndustryGroup
        label="第一優先"
        title="美容・ウェルネス系"
        items={["美容室", "ネイル / アイラッシュ", "エステ / リラクゼーション", "整体 / マッサージ", "パーソナルジム", "トリミングサロン"]}
        accent
      />
      <IndustryGroup
        label="第二優先"
        title="観光・インバウンド系"
        items={["観光地飲食店", "カフェ / ベーカリー", "土産物店", "着物レンタル", "体験型店舗"]}
      />
    </div>
  </section>
);

const IndustryGroup = ({ label, title, items, accent }) => (
  <div className="tc-card" style={{ padding: 24 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
      <span className={`tc-badge tc-badge-${accent ? "ok" : "mute"}`}>{label}</span>
    </div>
    <div style={{ fontSize: 19, fontWeight: 700, marginBottom: 14 }}>{title}</div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {items.map(it => (
        <span key={it} style={{
          padding: "8px 14px", background: "var(--surface-2)",
          border: "1px solid var(--line)",
          borderRadius: 999, fontSize: 13, color: "var(--ink-2)", fontWeight: 500,
        }}>{it}</span>
      ))}
    </div>
  </div>
);

const LPPricing = () => (
  <section style={{ padding: "80px 40px", background: "var(--bg-soft)" }}>
    <div style={{ textAlign: "center", marginBottom: 40 }}>
      <div style={{ fontSize: 12, color: "var(--p-600)", fontWeight: 700, letterSpacing: ".08em", marginBottom: 8 }}>料金プラン</div>
      <h2 style={{ fontSize: 30, margin: 0, letterSpacing: "-.01em" }}>店舗の規模に合わせて、3プラン。</h2>
      <p style={{ fontSize: 13.5, color: "var(--ink-2)", marginTop: 10 }}>初期費用0円 / 1ヶ月毎更新 / 解約はマイページから</p>
    </div>
    <div style={{ maxWidth: 1080, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
      <Plan name="Light" price="29,800" desc="月12本までの投稿運用と、口コミ返信30件まで" feats={["Googleマップ整備", "口コミ返信 月30件", "Google投稿 月8本", "月次レポート", "オーナー承認アプリ"]} />
      <Plan name="Standard" price="58,000" desc="サロン1店舗の標準プラン。投稿24本まで" feats={["Light の全機能", "口コミ返信 月60件", "Google + Instagram + LINE 月24本", "競合3店舗分析", "業種テンプレート適用", "多言語対応 (英語)"]} popular />
      <Plan name="Pro" price="98,000" desc="観光地・複数チャネル運用。投稿48本まで" feats={["Standard の全機能", "口コミ返信 上限なし", "投稿 月48本", "多言語 英・中・韓", "キャンペーンLP制作 1本/月", "専属担当者"]} />
    </div>
    <div style={{ textAlign: "center", marginTop: 24, fontSize: 12.5, color: "var(--muted)" }}>
      複数店舗割引・コンサル付き上位プランもご用意しています。
    </div>
  </section>
);

const Plan = ({ name, price, desc, feats, popular }) => (
  <div style={{
    background: "var(--surface)", borderRadius: 16, padding: 26,
    border: popular ? "1.5px solid var(--p-500)" : "1px solid var(--line)",
    boxShadow: popular ? "0 16px 40px rgba(45,122,85,.12)" : "var(--sh-1)",
    position: "relative",
  }}>
    {popular && <div style={{
      position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
      background: "var(--p-500)", color: "#fff", borderRadius: 999,
      padding: "4px 12px", fontSize: 11, fontWeight: 700, letterSpacing: ".06em",
    }}>人気プラン</div>}
    <div style={{ fontSize: 16, fontWeight: 700 }}>{name}</div>
    <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4, height: 36, lineHeight: 1.5 }}>{desc}</div>
    <div style={{ marginTop: 16, display: "flex", alignItems: "baseline", gap: 4 }}>
      <span style={{ fontSize: 13, color: "var(--muted)" }}>¥</span>
      <span className="tc-num" style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-.02em" }}>{price}</span>
      <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>/ 月（税抜）</span>
    </div>
    <button className={`tc-btn ${popular ? "tc-btn-primary" : "tc-btn-secondary"}`} style={{ width: "100%", justifyContent: "center", marginTop: 18 }}>
      このプランで相談する
    </button>
    <div style={{ marginTop: 18, paddingTop: 18, borderTop: "1px solid var(--line)" }}>
      {feats.map(f => (
        <div key={f} style={{ display: "flex", gap: 8, fontSize: 13, color: "var(--ink-2)", padding: "5px 0" }}>
          <span style={{ color: "var(--p-500)", flex: "0 0 auto", marginTop: 2 }}>{React.cloneElement(I.check, { size: 14 })}</span>
          <span>{f}</span>
        </div>
      ))}
    </div>
  </div>
);

const LPCTA = () => (
  <section style={{ padding: "72px 40px", textAlign: "center" }}>
    <div style={{
      maxWidth: 880, margin: "0 auto",
      background: "var(--surface)", border: "1px solid var(--line)",
      borderRadius: 20, padding: 48,
      boxShadow: "var(--sh-2)",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", right: -40, top: -40, width: 200, height: 200, background: "var(--p-50)", borderRadius: "50%" }} />
      <div style={{ position: "relative" }}>
        <h2 style={{ fontSize: 28, margin: 0, letterSpacing: "-.01em" }}>
          まずは、無料診断レポートから。
        </h2>
        <p style={{ fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.85, marginTop: 14 }}>
          Googleマップ・口コミ・写真・投稿・予約導線を5項目でスコア化。<br />
          改善優先度と今月やるべき施策まで、30分でお出しします。
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 24 }}>
          <button className="tc-btn tc-btn-primary" style={{ padding: "13px 22px", fontSize: 15 }}>
            無料診断を受ける {I.arrowR}
          </button>
          <button className="tc-btn tc-btn-secondary" style={{ padding: "13px 22px", fontSize: 15 }}>
            まずは相談する
          </button>
        </div>
      </div>
    </div>
  </section>
);

const LPFooter = () => (
  <footer style={{ padding: "32px 40px", borderTop: "1px solid var(--line)", color: "var(--muted)", fontSize: 12 }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div className="tc-logo" style={{ fontSize: 13 }}>
        <span className="tc-logo-mark"></span>
        <span>デジタル店長</span>
      </div>
      <div style={{ display: "flex", gap: 18 }}>
        <a>会社概要</a><a>プライバシー</a><a>特商法</a><a>お問い合わせ</a>
      </div>
      <div>© 2026 Tencho.ai</div>
    </div>
  </footer>
);

window.LP = LP;
