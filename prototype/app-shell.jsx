// app-shell.jsx — 実プロダクト風シェル (サイドバーナビゲーション付き)

const SCREEN_MAP = {
  dash:   () => <OperatorDashboard />,
  stores: () => <StoresListView />,
  rev:    () => <ReviewReply />,
  cal:    () => <PostCalendar />,
  appr:   () => <ApprovalQueueView />,
  rep:    () => <MonthlyReport />,
  comp:   () => <CompetitorsView />,
  tpl:    () => <Templates />,
  set:    () => <SettingsView />,
};

const AppShell = () => {
  const [active, setActive] = useLocalState("dso:active", "dash");

  const ScreenComponent = SCREEN_MAP[active] || SCREEN_MAP.dash;

  return (
    <div style={{
      display: "flex", height: "100vh", width: "100vw",
      background: "var(--bg)", fontFamily: "var(--font-jp)",
      overflow: "hidden",
    }}>
      <Sidebar active={active} onSelect={setActive} w={224} />
      <main style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
        <ScreenComponent />
      </main>
    </div>
  );
};

window.AppShell = AppShell;
