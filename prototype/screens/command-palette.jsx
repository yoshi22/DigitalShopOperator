// screens/command-palette.jsx — コマンドパレット ⌘K

const CMDK_SCREENS = [
  { id: "dash",   label: "ダッシュボード",    icon: I.home,    badge: "運用" },
  { id: "stores", label: "店舗一覧",          icon: I.store,   badge: "運用" },
  { id: "rev",    label: "口コミ・返信",       icon: I.chat,    badge: "運用" },
  { id: "cal",    label: "投稿カレンダー",    icon: I.cal,     badge: "運用" },
  { id: "appr",   label: "承認キュー",        icon: I.check,   badge: "運用" },
  { id: "rep",    label: "月次レポート",       icon: I.doc,     badge: "運用" },
  { id: "ai",     label: "AI店長チャット",    icon: I.bot,     badge: "AI" },
  { id: "comp",   label: "競合分析",          icon: I.chart,   badge: "分析" },
  { id: "tpl",    label: "テンプレート",       icon: I.layers,  badge: "分析" },
  { id: "msg",    label: "メッセージ",        icon: I.msg,     badge: "分析" },
  { id: "set",    label: "設定",             icon: I.cog,     badge: "設定" },
  { id: "help",   label: "ヘルプセンター",    icon: I.help,    badge: "設定" },
  { id: "audit",  label: "監査ログ",         icon: I.history, badge: "設定" },
];

const CMDK_ACTIONS = [
  { id: "new-store",   label: "新規店舗を追加",     icon: I.plus,     fn: () => window.__openOnboarding?.() },
  { id: "export-csv",  label: "CSVをエクスポート",   icon: I.download, fn: () => exportCSV("店舗一覧", [["店舗名","業種","プラン","スコア"],["Salon Lumo","美容室","Standard","56"]]) },
  { id: "print-pdf",   label: "レポートをPDF印刷",  icon: I.doc,      fn: () => printToPDF() },
  { id: "notifs",      label: "通知センターを開く",  icon: I.bell,     fn: () => window.__toggleNotifs?.() },
];

const CMDK_AI = [
  "今日の優先タスクを教えて",
  "先月スコアが悪化した原因は？",
  "来月のキャンペーン投稿を提案して",
  "競合の最新動向は？",
];

const fuzzy = (str, query) => str.toLowerCase().includes(query.toLowerCase());

const CommandPalette = ({ onNavigate }) => {
  const [open, setOpen]   = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [sel, setSel]     = React.useState(0);
  const inputRef = React.useRef(null);

  /* Register global opener + keyboard shortcut */
  React.useEffect(() => {
    window.__openCmdk = () => { setOpen(true); setQuery(""); setSel(0); };
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        window.__openCmdk();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      delete window.__openCmdk;
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  React.useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 30);
  }, [open]);

  const close = () => { setOpen(false); setQuery(""); };

  /* Build filtered item list */
  const filteredScreens  = CMDK_SCREENS.filter(x => !query || fuzzy(x.label, query));
  const filteredActions  = CMDK_ACTIONS.filter(x => !query || fuzzy(x.label, query));
  const filteredAI       = CMDK_AI.filter(x => !query || fuzzy(x, query));

  const allItems = [
    ...filteredScreens.map(x => ({ ...x, group: "nav" })),
    ...filteredActions.map(x => ({ ...x, group: "action" })),
    ...filteredAI.map(x => ({ id: x, label: x, icon: I.bot, group: "ai" })),
  ];

  const handleKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel(s => Math.min(s+1, allItems.length-1)); }
    if (e.key === "ArrowUp")   { e.preventDefault(); setSel(s => Math.max(s-1, 0)); }
    if (e.key === "Enter")     { e.preventDefault(); runItem(allItems[sel]); }
    if (e.key === "Escape")    { close(); }
  };

  const runItem = (item) => {
    if (!item) return;
    close();
    if (item.group === "nav" && onNavigate) {
      onNavigate(item.id);
    } else if (item.group === "action" && item.fn) {
      item.fn();
    } else if (item.group === "ai") {
      if (onNavigate) onNavigate("ai");
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent("dso:ai-prompt", { detail: item.label }));
      }, 200);
    }
  };

  if (!open) return null;

  let idx = 0;
  const renderGroup = (title, items, group) => {
    if (!items.length) return null;
    return (
      <React.Fragment key={group}>
        <div className="tc-cmdk-group-label">{title}</div>
        {items.map(item => {
          const i = idx++;
          const active = i === sel;
          return (
            <button key={item.id} className={`tc-cmdk-item ${active ? "selected" : ""}`}
              onMouseEnter={() => setSel(i)}
              onClick={() => runItem({ ...item, group })}>
              <span className="icon">{React.cloneElement(item.icon, { size: 15 })}</span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && <span className="badge">{item.badge}</span>}
              {group === "ai" && <span className="badge">AI へ転送</span>}
            </button>
          );
        })}
      </React.Fragment>
    );
  };

  return (
    <div className="tc-cmdk-overlay" onMouseDown={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="tc-cmdk-panel" onKeyDown={handleKey}>
        <input ref={inputRef} className="tc-cmdk-input"
          value={query} onChange={e => { setQuery(e.target.value); setSel(0); }}
          placeholder="画面・アクション・AI に聞くことを検索…"
        />
        <div className="tc-cmdk-list">
          {allItems.length === 0 && (
            <div style={{ padding: 32, textAlign: "center", color: "var(--muted)", fontSize: 13 }}>
              「{query}」に一致する項目が見つかりません
            </div>
          )}
          {renderGroup("画面ジャンプ", filteredScreens, "nav")}
          {renderGroup("クイックアクション", filteredActions, "action")}
          {renderGroup("AI店長に聞く", filteredAI, "ai")}
        </div>
        <div style={{
          padding: "8px 14px",
          borderTop: "1px solid var(--line)",
          display: "flex", gap: 12,
          fontSize: 11, color: "var(--muted-2)",
        }}>
          <span>↑↓ 選択</span>
          <span>⏎ 実行</span>
          <span>Esc 閉じる</span>
        </div>
      </div>
    </div>
  );
};

window.CommandPalette = CommandPalette;
