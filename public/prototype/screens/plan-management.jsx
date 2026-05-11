// screens/plan-management.jsx — プラン変更・解約フロー

const PLANS = [
  {
    id: "light",
    name: "Light",
    price: 28000,
    priceLabel: "¥28,000",
    unit: "/月",
    stores: 1,
    color: "var(--info)",
    features: [
      { label: "Googleマップ最適化",    ok: true },
      { label: "月8本投稿",            ok: true },
      { label: "口コミ自動返信",        ok: false },
      { label: "Instagram連携",        ok: false },
      { label: "LINE連携",             ok: false },
      { label: "競合分析",             ok: false },
      { label: "月次レポート",          ok: true },
      { label: "専任担当",             ok: false },
    ],
  },
  {
    id: "standard",
    name: "Standard",
    price: 58000,
    priceLabel: "¥58,000",
    unit: "/月",
    stores: 3,
    color: "var(--p-500)",
    badge: "現在のプラン",
    features: [
      { label: "Googleマップ最適化",    ok: true },
      { label: "月24本投稿",           ok: true },
      { label: "口コミ自動返信",        ok: true },
      { label: "Instagram連携",        ok: true },
      { label: "LINE連携",             ok: false },
      { label: "競合分析",             ok: true },
      { label: "月次レポート",          ok: true },
      { label: "専任担当",             ok: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: 98000,
    priceLabel: "¥98,000",
    unit: "/月",
    stores: 10,
    color: "#7A4FA3",
    features: [
      { label: "Googleマップ最適化",    ok: true },
      { label: "月30本投稿",           ok: true },
      { label: "口コミ自動返信",        ok: true },
      { label: "Instagram連携",        ok: true },
      { label: "LINE連携",             ok: true },
      { label: "競合分析（強化版）",    ok: true },
      { label: "月次レポート",          ok: true },
      { label: "専任担当",             ok: true },
    ],
  },
];

const CANCEL_REASONS = [
  "料金が高い",
  "機能が合わない",
  "運用効果が見えなかった",
  "別のサービスに切り替える",
  "店舗を閉店・縮小する",
  "その他",
];

const PlanManagement = () => {
  const [currentPlan, setCurrentPlan] = useLocalState("dso:plan", "standard");
  const [modal, setModal]   = React.useState(null); // null | { type: "change", to } | { type: "cancel" }
  const [cancelStep, setCancelStep] = React.useState(0); // 0: reason, 1: offer, 2: confirm, 3: done
  const [cancelReason, setCancelReason] = React.useState("");

  const current = PLANS.find(p => p.id === currentPlan) || PLANS[1];

  const confirmChange = (to) => {
    setCurrentPlan(to);
    setModal(null);
    window.dispatchEvent(new CustomEvent("dso:audit-log", {
      detail: { action: "プラン変更", target: `${currentPlan} → ${to}` }
    }));
  };

  const finishCancel = () => {
    window.dispatchEvent(new CustomEvent("dso:audit-log", {
      detail: { action: "解約申請", target: cancelReason }
    }));
    setCancelStep(3);
  };

  return (
    <div style={{ display: "flex", height: "100%", background: "var(--bg)", fontFamily: "var(--font-jp)" }}>
      <Sidebar active="set" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar sub="設定 / 契約・プラン" title="プラン・解約管理" />
        <div className="tc-scroll" style={{ flex: 1, overflow: "auto", padding: 32 }}>
          <div style={{ maxWidth: 920, margin: "0 auto" }}>

            {/* Current plan banner */}
            <div style={{
              background: "var(--p-50)", border: "1px solid var(--p-200)",
              borderRadius: 14, padding: "18px 24px", marginBottom: 28,
              display: "flex", alignItems: "center", gap: 20,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: "var(--p-600)", fontWeight: 700, letterSpacing: ".06em", marginBottom: 4 }}>現在のプラン</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: "var(--p-700)" }}>
                  {current.name}
                  <span style={{ fontSize: 14, fontWeight: 500, color: "var(--p-600)", marginLeft: 10 }}>
                    {current.priceLabel}{current.unit}
                  </span>
                </div>
              </div>
              <div style={{ fontSize: 12.5, color: "var(--ink-2)", textAlign: "right" }}>
                <div>次回更新: 2026年6月1日</div>
                <div>お支払い: VISA ****-4242</div>
              </div>
            </div>

            {/* Plan comparison */}
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>プランを比較・変更</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32 }}>
              {PLANS.map(p => {
                const isCurrent = p.id === currentPlan;
                return (
                  <div key={p.id} className={`tc-plan-card ${isCurrent ? "current" : ""}`}>
                    <div style={{ marginBottom: 16 }}>
                      {p.badge && (
                        <span style={{
                          fontSize: 10.5, fontWeight: 700, padding: "2px 8px",
                          background: "var(--p-500)", color: "#fff", borderRadius: 99,
                          marginBottom: 8, display: "inline-block",
                        }}>{p.badge}</span>
                      )}
                      <div style={{ fontSize: 18, fontWeight: 800, color: p.color }}>{p.name}</div>
                      <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "var(--font-num)", marginTop: 4 }}>
                        {p.priceLabel}<span style={{ fontSize: 12, fontWeight: 500, color: "var(--muted)" }}>{p.unit}</span>
                      </div>
                      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>最大{p.stores}店舗</div>
                    </div>

                    <div style={{ display: "grid", gap: 8, marginBottom: 20 }}>
                      {p.features.map(f => (
                        <div key={f.label} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5 }}>
                          <span style={{ color: f.ok ? "var(--p-500)" : "var(--line-2)", flexShrink: 0 }}>
                            {f.ok ? React.cloneElement(I.check, { size: 14, sw: 2.5 }) : "✕"}
                          </span>
                          <span style={{ color: f.ok ? "var(--ink-2)" : "var(--muted-2)" }}>{f.label}</span>
                        </div>
                      ))}
                    </div>

                    {isCurrent ? (
                      <button disabled className="tc-btn tc-btn-secondary tc-btn-sm" style={{ width: "100%" }}>
                        現在のプラン
                      </button>
                    ) : (
                      <button onClick={() => setModal({ type: "change", to: p.id })}
                        className={`tc-btn tc-btn-sm ${p.price > current.price ? "tc-btn-primary" : "tc-btn-secondary"}`}
                        style={{ width: "100%" }}>
                        {p.price > current.price ? "アップグレード" : "ダウングレード"}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Cancel section */}
            <div style={{
              background: "var(--risk-bg)", border: "1px solid #ECC5BF",
              borderRadius: 14, padding: "20px 24px",
            }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "var(--risk)", marginBottom: 8 }}>解約について</div>
              <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.7, marginBottom: 14 }}>
                解約は次回更新日（2026年6月1日）の1ヶ月前までにお申し込みください。<br />
                解約後もデータは90日間保持されます。再契約は随時可能です。
              </div>
              <button onClick={() => { setModal({ type: "cancel" }); setCancelStep(0); }}
                className="tc-btn tc-btn-sm"
                style={{ background: "transparent", color: "var(--risk)", border: "1px solid #ECC5BF" }}>
                解約申請を開始する
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Change plan modal */}
      {modal?.type === "change" && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9000,
          background: "rgba(10,15,10,.5)", display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{
            width: 440, background: "var(--surface)", borderRadius: "var(--r-xl)",
            padding: 28, boxShadow: "var(--sh-3)",
          }}>
            {(() => {
              const to = PLANS.find(p => p.id === modal.to);
              const isUp = to.price > current.price;
              return (
                <>
                  <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>
                    {isUp ? "アップグレード" : "ダウングレード"}の確認
                  </div>
                  <div style={{ fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.7, marginBottom: 20 }}>
                    <b>{current.name}</b>（{current.priceLabel}/月）から<br />
                    <b>{to.name}</b>（{to.priceLabel}/月）に変更します。<br />
                    {isUp ? "変更は即時反映されます。" : "ダウングレードは次回更新日から適用されます。"}
                  </div>
                  <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                    <button onClick={() => setModal(null)} className="tc-btn tc-btn-secondary tc-btn-sm">キャンセル</button>
                    <button onClick={() => confirmChange(modal.to)} className="tc-btn tc-btn-primary tc-btn-sm">確定する</button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Cancel modal */}
      {modal?.type === "cancel" && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9000,
          background: "rgba(10,15,10,.5)", display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{
            width: 480, background: "var(--surface)", borderRadius: "var(--r-xl)",
            padding: 28, boxShadow: "var(--sh-3)",
          }}>
            {cancelStep === 0 && (
              <>
                <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>解約理由をお聞かせください</div>
                <div style={{ fontSize: 12.5, color: "var(--muted)", marginBottom: 18 }}>今後のサービス改善のために使用します。</div>
                <div style={{ display: "grid", gap: 8, marginBottom: 20 }}>
                  {CANCEL_REASONS.map(r => (
                    <button key={r} onClick={() => setCancelReason(r)}
                      style={{
                        padding: "10px 14px", border: `1.5px solid ${cancelReason === r ? "var(--risk)" : "var(--line-2)"}`,
                        borderRadius: 10, background: cancelReason === r ? "var(--risk-bg)" : "var(--surface)",
                        color: cancelReason === r ? "var(--risk)" : "var(--ink-2)",
                        cursor: "pointer", fontFamily: "var(--font-jp)", fontSize: 13.5, textAlign: "left",
                        fontWeight: cancelReason === r ? 700 : 400,
                      }}>{r}</button>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                  <button onClick={() => setModal(null)} className="tc-btn tc-btn-secondary tc-btn-sm">キャンセル</button>
                  <button onClick={() => setCancelStep(1)} disabled={!cancelReason}
                    className="tc-btn tc-btn-sm" style={{ background: "var(--risk)", color: "#fff", border: "none" }}>
                    次へ
                  </button>
                </div>
              </>
            )}

            {cancelStep === 1 && (
              <>
                <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>解約前に特別オファーをご確認ください</div>
                <div style={{
                  background: "var(--p-50)", border: "1px solid var(--p-200)",
                  borderRadius: 12, padding: "16px 18px", marginBottom: 18,
                }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--p-700)", marginBottom: 6 }}>1ヶ月無料延長オファー</div>
                  <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.7 }}>
                    解約申請を取り消すことで、次月分を無料でご提供します。<br />
                    お試しの継続をぜひご検討ください。
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                  <button onClick={() => { setModal(null); setCancelStep(0); }} className="tc-btn tc-btn-primary tc-btn-sm">
                    オファーを受け取る
                  </button>
                  <button onClick={() => setCancelStep(2)}
                    className="tc-btn tc-btn-ghost tc-btn-sm" style={{ color: "var(--muted)" }}>
                    それでも解約する
                  </button>
                </div>
              </>
            )}

            {cancelStep === 2 && (
              <>
                <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, color: "var(--risk)" }}>解約の最終確認</div>
                <div style={{ fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.7, marginBottom: 20 }}>
                  解約申請を送信します。次回更新日（2026年6月1日）をもってサービスが終了します。<br />
                  データは90日間保持されます。
                </div>
                <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                  <button onClick={() => setModal(null)} className="tc-btn tc-btn-secondary tc-btn-sm">キャンセル</button>
                  <button onClick={finishCancel}
                    className="tc-btn tc-btn-sm" style={{ background: "var(--risk)", color: "#fff", border: "none" }}>
                    解約申請を送信
                  </button>
                </div>
              </>
            )}

            {cancelStep === 3 && (
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>📬</div>
                <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>解約申請を受け付けました</div>
                <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.7, marginBottom: 20 }}>
                  担当者より2営業日以内にご連絡いたします。<br />
                  ご利用いただきありがとうございました。
                </div>
                <button onClick={() => { setModal(null); setCancelStep(0); }}
                  className="tc-btn tc-btn-secondary tc-btn-sm">
                  閉じる
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

window.PlanManagement = PlanManagement;
