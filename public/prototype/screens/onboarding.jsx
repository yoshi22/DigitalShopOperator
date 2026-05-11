// screens/onboarding.jsx — 新規店舗オンボーディングウィザード

const STEPS = ["店舗情報", "チャネル連携", "ターゲット顧客", "プラン選択", "完了"];
const CHANNELS = ["Google ビジネスプロフィール", "Instagram (Meta API)", "LINE公式アカウント", "Webサイト"];
const TARGETS  = ["20〜30代女性", "30〜50代女性", "ファミリー層", "ビジネスパーソン", "シニア層", "観光客・インバウンド"];
const PLANS_OB = [
  { id: "light",    name: "Light",    price: "¥28,000/月", stores: 1, features: ["Googleマップ最適化","月8本投稿","月次レポート"] },
  { id: "standard", name: "Standard", price: "¥58,000/月", stores: 3, features: ["Lightの全機能","Instagram連携","競合分析","口コミ自動返信"] },
  { id: "pro",      name: "Pro",      price: "¥98,000/月", stores: 10, features: ["Standardの全機能","LINE連携","AI強化分析","専任担当"] },
];

const INIT_DRAFT = { name: "", industry: "", address: "", phone: "", channels: [], targets: [], plan: "standard", step: 0 };

const StepIndicator = ({ current, total }) => (
  <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center", marginBottom: 28 }}>
    {Array.from({ length: total }, (_, i) => (
      <React.Fragment key={i}>
        <div style={{
          width: i < current ? 28 : (i === current ? 28 : 28), height: 4, borderRadius: 2,
          background: i < current ? "var(--p-400)" : i === current ? "var(--p-500)" : "var(--line-2)",
          transition: "background .3s",
        }} />
      </React.Fragment>
    ))}
  </div>
);

const FieldRow = ({ label, children }) => (
  <div style={{ display: "grid", gap: 6, marginBottom: 16 }}>
    <label style={{ fontSize: 12.5, fontWeight: 600, color: "var(--ink-2)" }}>{label}</label>
    {children}
  </div>
);

const TextInput = ({ value, onChange, placeholder }) => (
  <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
    style={{
      padding: "9px 12px", border: "1px solid var(--line-2)", borderRadius: 8,
      fontSize: 13.5, fontFamily: "var(--font-jp)", color: "var(--ink)",
      background: "var(--surface)", outline: "none", width: "100%",
    }}
  />
);

const Toggle = ({ label, checked, onToggle }) => (
  <button onClick={onToggle} style={{
    display: "flex", alignItems: "center", gap: 10,
    padding: "10px 14px", border: `1.5px solid ${checked ? "var(--p-500)" : "var(--line-2)"}`,
    borderRadius: 10, background: checked ? "var(--p-50)" : "var(--surface)",
    cursor: "pointer", fontFamily: "var(--font-jp)", fontSize: 13.5,
    color: checked ? "var(--p-700)" : "var(--ink-2)", fontWeight: checked ? 600 : 400,
    transition: "all .15s", width: "100%", textAlign: "left",
  }}>
    <span style={{
      width: 18, height: 18, borderRadius: 4, flexShrink: 0,
      border: `2px solid ${checked ? "var(--p-500)" : "var(--line-2)"}`,
      background: checked ? "var(--p-500)" : "transparent",
      display: "grid", placeItems: "center", color: "#fff",
    }}>
      {checked && React.cloneElement(I.check, { size: 11, sw: 3 })}
    </span>
    {label}
  </button>
);

const OnboardingWizard = () => {
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = useLocalState("dso:onboarding-draft", INIT_DRAFT);

  React.useEffect(() => {
    window.__openOnboarding = () => setOpen(true);
    return () => { delete window.__openOnboarding; };
  }, []);

  const upd = (key, val) => setDraft(d => ({ ...d, [key]: val }));

  const toggleList = (key, val) => setDraft(d => {
    const arr = d[key] || [];
    return { ...d, [key]: arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val] };
  });

  const next = () => setDraft(d => ({ ...d, step: Math.min(d.step + 1, STEPS.length - 1) }));
  const prev = () => setDraft(d => ({ ...d, step: Math.max(d.step - 1, 0) }));
  const finish = () => {
    window.dispatchEvent(new CustomEvent("dso:audit-log", {
      detail: { action: "店舗追加", target: draft.name || "新規店舗" }
    }));
    setDraft(INIT_DRAFT);
    setOpen(false);
  };

  if (!open) return null;

  const step = draft.step;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 8500,
      background: "rgba(10,15,10,.5)",
      display: "flex", alignItems: "center", justifyContent: "center",
      backdropFilter: "blur(2px)",
    }}>
      <div style={{
        width: 560, maxHeight: "88vh",
        background: "var(--surface)",
        borderRadius: "var(--r-xl)",
        boxShadow: "var(--sh-3)",
        display: "flex", flexDirection: "column",
        overflow: "hidden",
      }}>
        {/* Header */}
        <div style={{
          padding: "20px 24px 0",
          borderBottom: "1px solid var(--line)",
        }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: 16 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 700 }}>新規店舗オンボーディング</div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
                ステップ {step + 1} / {STEPS.length} — {STEPS[step]}
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{
              border: "1px solid var(--line)", background: "none",
              borderRadius: 8, cursor: "pointer", width: 32, height: 32,
              display: "grid", placeItems: "center", color: "var(--muted)",
            }}>✕</button>
          </div>
          <StepIndicator current={step} total={STEPS.length} />
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflow: "auto", padding: "24px" }} className="tc-scroll">

          {step === 0 && (
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>基本情報を入力してください</div>
              <FieldRow label="店舗名 *">
                <TextInput value={draft.name} onChange={v => upd("name", v)} placeholder="例: Salon Lumo 原宿" />
              </FieldRow>
              <FieldRow label="業種 *">
                <select value={draft.industry} onChange={e => upd("industry", e.target.value)}
                  style={{ padding: "9px 12px", border: "1px solid var(--line-2)", borderRadius: 8, fontSize: 13.5, fontFamily: "var(--font-jp)", color: "var(--ink)", background: "var(--surface)", width: "100%" }}>
                  <option value="">業種を選択</option>
                  {["美容室", "ネイルサロン", "エステ", "整体・マッサージ", "カフェ・飲食", "小売", "その他"].map(o =>
                    <option key={o} value={o}>{o}</option>
                  )}
                </select>
              </FieldRow>
              <FieldRow label="住所">
                <TextInput value={draft.address} onChange={v => upd("address", v)} placeholder="東京都渋谷区…" />
              </FieldRow>
              <FieldRow label="電話番号">
                <TextInput value={draft.phone} onChange={v => upd("phone", v)} placeholder="03-XXXX-XXXX" />
              </FieldRow>
            </div>
          )}

          {step === 1 && (
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>連携するチャネルを選択</div>
              <div style={{ fontSize: 12.5, color: "var(--ink-2)", marginBottom: 18, lineHeight: 1.6 }}>
                選択したチャネルで投稿・口コミ管理を自動化します。後から変更可能です。
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                {CHANNELS.map(ch => (
                  <Toggle key={ch} label={ch}
                    checked={draft.channels.includes(ch)}
                    onToggle={() => toggleList("channels", ch)} />
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>ターゲット顧客像を選択</div>
              <div style={{ fontSize: 12.5, color: "var(--ink-2)", marginBottom: 18, lineHeight: 1.6 }}>
                AI投稿・返信のトーン調整に使用します。複数選択可能です。
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                {TARGETS.map(t => (
                  <Toggle key={t} label={t}
                    checked={draft.targets.includes(t)}
                    onToggle={() => toggleList("targets", t)} />
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 18 }}>プランを選択</div>
              <div style={{ display: "grid", gap: 14 }}>
                {PLANS_OB.map(p => (
                  <button key={p.id} onClick={() => upd("plan", p.id)} style={{
                    border: `2px solid ${draft.plan === p.id ? "var(--p-500)" : "var(--line-2)"}`,
                    borderRadius: 12, padding: "16px 18px", background: draft.plan === p.id ? "var(--p-50)" : "var(--surface)",
                    cursor: "pointer", textAlign: "left", fontFamily: "var(--font-jp)", transition: "all .15s",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                      <div style={{ flex: 1, fontSize: 15, fontWeight: 700, color: draft.plan === p.id ? "var(--p-700)" : "var(--ink)" }}>{p.name}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, fontFamily: "var(--font-num)", color: draft.plan === p.id ? "var(--p-700)" : "var(--ink)" }}>{p.price}</div>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {p.features.map(f => (
                        <span key={f} style={{
                          fontSize: 11.5, padding: "2px 8px", borderRadius: 99,
                          background: draft.plan === p.id ? "var(--p-100)" : "var(--bg-soft)",
                          color: draft.plan === p.id ? "var(--p-700)" : "var(--ink-2)",
                          fontFamily: "var(--font-jp)",
                        }}>{f}</span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div style={{ textAlign: "center", paddingTop: 12 }}>
              <div style={{
                width: 64, height: 64, borderRadius: "50%", background: "var(--p-500)",
                display: "grid", placeItems: "center", margin: "0 auto 20px",
              }}>
                {React.cloneElement(I.check, { size: 32, stroke: "#fff", sw: 2.5 })}
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>セットアップ完了！</div>
              <div style={{ fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.8, marginBottom: 20 }}>
                <b>{draft.name || "新規店舗"}</b> のオンボーディングが完了しました。<br />
                担当スタッフが24時間以内にアカウント設定を開始します。
              </div>
              <div style={{ display: "grid", gap: 10, textAlign: "left", background: "var(--bg-soft)", borderRadius: 12, padding: 18 }}>
                {[
                  ["店舗名", draft.name || "—"],
                  ["業種",   draft.industry || "—"],
                  ["連携チャネル", draft.channels.join("、") || "—"],
                  ["プラン", PLANS_OB.find(p => p.id === draft.plan)?.name || "—"],
                ].map(([l, v]) => (
                  <div key={l} style={{ display: "flex", gap: 12, fontSize: 13 }}>
                    <span style={{ width: 120, color: "var(--muted)", flexShrink: 0 }}>{l}</span>
                    <span style={{ fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          padding: "16px 24px",
          borderTop: "1px solid var(--line)",
          display: "flex", gap: 10, justifyContent: "flex-end",
        }}>
          {step > 0 && step < 4 && (
            <button onClick={prev} className="tc-btn tc-btn-secondary tc-btn-sm">← 戻る</button>
          )}
          <button onClick={() => { setDraft(d => ({ ...d })); setOpen(false); }}
            className="tc-btn tc-btn-ghost tc-btn-sm">
            後で続ける
          </button>
          {step < 4 && (
            <button onClick={next} className="tc-btn tc-btn-primary tc-btn-sm"
              disabled={step === 0 && !draft.name}>
              {step === 3 ? "オンボーディング開始" : "次へ →"}
            </button>
          )}
          {step === 4 && (
            <button onClick={finish} className="tc-btn tc-btn-primary tc-btn-sm">
              ダッシュボードへ戻る
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

window.OnboardingWizard = OnboardingWizard;
