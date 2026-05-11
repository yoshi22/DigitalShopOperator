// screens/help-center.jsx — ヘルプセンター / FAQ

const FAQ_DATA = [
  {
    category: "はじめに",
    icon: I.sparkle,
    articles: [
      {
        id: "h1", title: "デジタル店長AIとは何ですか？",
        body: "デジタル店長AIは、Googleマップ・SNS・口コミ運用をAIで自動化するB2B SaaSサービスです。運用代行スタッフとAIが連携し、店舗の集客力向上を支援します。",
      },
      {
        id: "h2", title: "初期設定はどのくらいかかりますか？",
        body: "通常、契約後2〜3営業日でセットアップが完了します。担当スタッフが設定全体をサポートします。Googleビジネスプロフィールのオーナー確認が最大のボトルネックになるケースがあります。",
      },
      {
        id: "h3", title: "複数店舗の管理はできますか？",
        body: "Standard以上のプランで複数店舗（最大3店舗）の一元管理が可能です。Proプランでは最大10店舗まで対応します。店舗ごとに個別の戦略とコンテンツを設定できます。",
      },
    ],
  },
  {
    category: "投稿管理",
    icon: I.cal,
    articles: [
      {
        id: "p1", title: "投稿は自動で公開されますか？",
        body: "AIが投稿案を作成し、担当スタッフが確認後、オーナー様の承認を経て公開されます。承認フローをオフにして自動公開にすることも設定から変更可能です。",
      },
      {
        id: "p2", title: "投稿の頻度は変更できますか？",
        body: "プランごとの推奨頻度はありますが、業種やキャンペーン状況に応じて柔軟に調整可能です。メッセージ機能から担当スタッフにご連絡ください。",
      },
      {
        id: "p3", title: "NGワード・禁止表現はどう設定しますか？",
        body: "設定 → NGワードから、AI投稿案・返信案に含めてはいけない表現を登録できます。薬機法・景表法に関わる表現は自動チェックされます。",
      },
    ],
  },
  {
    category: "口コミ返信",
    icon: I.chat,
    articles: [
      {
        id: "r1", title: "低評価の口コミへの返信はどうなりますか？",
        body: "☆3以下の口コミはAIが最優先で返信案を生成し、担当スタッフが確認します。特にクレーム内容のある口コミは「要確認」フラグがつき、人間が最終確認して返信します。",
      },
      {
        id: "r2", title: "口コミへの返信速度の目標は？",
        body: "Googleマップの評価アルゴリズムは返信速度を考慮します。本サービスでは通常24〜48時間以内の返信を目標としています。",
      },
      {
        id: "r3", title: "口コミの削除依頼はできますか？",
        body: "事実と異なる口コミや不適切な口コミについては、Googleへの報告サポートを行います。ただし削除はGoogleの判断によるため保証はできません。",
      },
    ],
  },
  {
    category: "レポート",
    icon: I.doc,
    articles: [
      {
        id: "rep1", title: "月次レポートはいつ届きますか？",
        body: "毎月末（最終営業日前後）に担当スタッフが作成し、オーナー様へ送付します。レポートは顧客向けダッシュボードからも確認できます。",
      },
      {
        id: "rep2", title: "レポートをPDFでダウンロードできますか？",
        body: "月次レポート画面右上の「PDF印刷」ボタンからPDF形式で出力できます。ブラウザの印刷機能を使って保存してください。",
      },
    ],
  },
  {
    category: "プラン・料金",
    icon: I.doc,
    articles: [
      {
        id: "pl1", title: "プランの変更はいつでもできますか？",
        body: "アップグレードは即時反映されます。ダウングレードは次回更新日から適用されます。設定 → プラン管理から手続きできます。",
      },
      {
        id: "pl2", title: "解約した場合、データは消えますか？",
        body: "解約後90日間はデータが保持されます。この期間中に再契約いただければデータはそのまま引き継がれます。",
      },
      {
        id: "pl3", title: "請求書・領収書の発行はできますか？",
        body: "設定 → 契約・プランから過去の請求書のダウンロードが可能です。法人向けの請求書払いにも対応しています。",
      },
    ],
  },
  {
    category: "トラブルシューティング",
    icon: I.warn,
    articles: [
      {
        id: "t1", title: "Googleビジネスプロフィールと連携できません",
        body: "Googleビジネスプロフィールのオーナー確認が必要です。設定 → API連携から連携状況を確認し、「再接続」をお試しください。解決しない場合は担当スタッフへご連絡ください。",
      },
      {
        id: "t2", title: "承認通知が届きません",
        body: "設定 → 通知設定でメール通知がオンになっているかご確認ください。迷惑メールフォルダもご確認ください。",
      },
      {
        id: "t3", title: "投稿が公開されていないようです",
        body: "投稿カレンダーで対象投稿のステータスを確認してください。「顧客承認待ち」のままになっている場合は、承認画面からご承認ください。",
      },
    ],
  },
];

const HelpCenter = () => {
  const [query, setQuery] = React.useState("");
  const [activeArticle, setActiveArticle] = React.useState(null);
  const [activeCategory, setActiveCategory] = React.useState(FAQ_DATA[0].category);

  const searchResults = React.useMemo(() => {
    if (!query.trim()) return null;
    const q = query.toLowerCase();
    return FAQ_DATA.flatMap(cat =>
      cat.articles
        .filter(a => a.title.toLowerCase().includes(q) || a.body.toLowerCase().includes(q))
        .map(a => ({ ...a, category: cat.category }))
    );
  }, [query]);

  const currentCat = FAQ_DATA.find(c => c.category === activeCategory);

  return (
    <div style={{ display: "flex", height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)" }}>
      <Sidebar active="help" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar sub="ヘルプ" title="ヘルプセンター" />
        <div className="tc-scroll" style={{ flex: 1, overflow: "auto", padding: 32 }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>

            {/* Search bar */}
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              background: "var(--surface)", border: "1px solid var(--line-2)",
              borderRadius: "var(--r-lg)", padding: "12px 16px",
              boxShadow: "var(--sh-1)", marginBottom: 28,
            }}>
              {React.cloneElement(I.search, { size: 18, stroke: "var(--muted)" })}
              <input
                value={query} onChange={e => { setQuery(e.target.value); setActiveArticle(null); }}
                placeholder="質問・キーワードで検索…"
                style={{
                  flex: 1, border: "none", background: "transparent",
                  fontSize: 15, color: "var(--ink)", outline: "none",
                  fontFamily: "var(--font-jp)",
                }}
              />
              {query && (
                <button onClick={() => setQuery("")} style={{
                  border: "none", background: "none", cursor: "pointer",
                  color: "var(--muted)", fontSize: 16, padding: 0,
                }}>✕</button>
              )}
            </div>

            {/* Article detail view */}
            {activeArticle && (
              <div className="tc-card" style={{ padding: 28, marginBottom: 24 }}>
                <button onClick={() => setActiveArticle(null)} className="tc-btn tc-btn-ghost tc-btn-xs" style={{ marginBottom: 16 }}>
                  ← カテゴリに戻る
                </button>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>{activeArticle.title}</div>
                {activeArticle.category && (
                  <span className="tc-badge tc-badge-info" style={{ marginBottom: 14, display: "inline-flex" }}>{activeArticle.category}</span>
                )}
                <div style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.9 }}>{activeArticle.body}</div>
                <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid var(--line)", fontSize: 12.5, color: "var(--muted)" }}>
                  この記事は役に立ちましたか？
                  <button className="tc-btn tc-btn-secondary tc-btn-xs" style={{ marginLeft: 10 }}>👍 はい</button>
                  <button className="tc-btn tc-btn-ghost tc-btn-xs" style={{ marginLeft: 6 }}>👎 いいえ</button>
                </div>
              </div>
            )}

            {/* Search results */}
            {!activeArticle && searchResults !== null && (
              <div>
                <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 14 }}>
                  「{query}」の検索結果: {searchResults.length}件
                </div>
                {searchResults.length === 0 ? (
                  <div style={{ textAlign: "center", padding: 40, color: "var(--muted)" }}>
                    <div style={{ fontSize: 32, marginBottom: 12 }}>🔍</div>
                    <div>一致する記事が見つかりませんでした</div>
                    <div style={{ fontSize: 12, marginTop: 8 }}>担当スタッフにメッセージでご質問ください</div>
                  </div>
                ) : (
                  <div style={{ display: "grid", gap: 12 }}>
                    {searchResults.map(a => (
                      <div key={a.id} className="tc-card" style={{ padding: "16px 20px", cursor: "pointer" }}
                        onClick={() => setActiveArticle(a)}>
                        <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                          <div style={{ flex: 1 }}>
                            <span className="tc-badge tc-badge-mute" style={{ marginBottom: 6 }}>{a.category}</span>
                            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{a.title}</div>
                            <div style={{ fontSize: 12.5, color: "var(--muted)", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                              {a.body}
                            </div>
                          </div>
                          <span style={{ color: "var(--muted)", flexShrink: 0 }}>{I.arrowR}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Category browser */}
            {!activeArticle && searchResults === null && (
              <div style={{ display: "flex", gap: 24 }}>
                {/* Category list */}
                <div style={{ width: 200, flexShrink: 0 }}>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--muted)", letterSpacing: ".1em", marginBottom: 10 }}>カテゴリ</div>
                  {FAQ_DATA.map(cat => (
                    <button key={cat.category} onClick={() => setActiveCategory(cat.category)}
                      style={{
                        display: "flex", alignItems: "center", gap: 8,
                        width: "100%", padding: "9px 12px",
                        border: "none", borderRadius: 8, cursor: "pointer",
                        background: activeCategory === cat.category ? "var(--p-50)" : "transparent",
                        color: activeCategory === cat.category ? "var(--p-700)" : "var(--ink-2)",
                        fontSize: 13, fontWeight: activeCategory === cat.category ? 700 : 500,
                        fontFamily: "var(--font-jp)", textAlign: "left",
                        marginBottom: 2,
                      }}>
                      <span style={{ color: activeCategory === cat.category ? "var(--p-500)" : "var(--muted)" }}>
                        {React.cloneElement(cat.icon, { size: 14 })}
                      </span>
                      {cat.category}
                      <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--muted-2)" }}>{cat.articles.length}</span>
                    </button>
                  ))}
                </div>

                {/* Article list */}
                <div style={{ flex: 1 }}>
                  {currentCat && (
                    <>
                      <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>{currentCat.category}</div>
                      <div style={{ display: "grid", gap: 10 }}>
                        {currentCat.articles.map(a => (
                          <div key={a.id} className="tc-card" style={{ padding: "16px 20px", cursor: "pointer" }}
                            onClick={() => setActiveArticle({ ...a, category: currentCat.category })}>
                            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                              <div style={{ flex: 1 }}>
                                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{a.title}</div>
                                <div style={{ fontSize: 12.5, color: "var(--muted)", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                                  {a.body}
                                </div>
                              </div>
                              <span style={{ color: "var(--muted)", flexShrink: 0 }}>{I.arrowR}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Contact support */}
            {!activeArticle && (
              <div style={{
                marginTop: 36, padding: "20px 24px",
                background: "var(--p-50)", border: "1px solid var(--p-100)",
                borderRadius: "var(--r-lg)",
                display: "flex", alignItems: "center", gap: 20,
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>解決しませんでしたか？</div>
                  <div style={{ fontSize: 12.5, color: "var(--ink-2)" }}>担当スタッフが直接サポートします。</div>
                </div>
                <button className="tc-btn tc-btn-primary tc-btn-sm"
                  onClick={() => window.__setScreen?.("msg")}>
                  {I.msg} メッセージで問い合わせ
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

window.HelpCenter = HelpCenter;
