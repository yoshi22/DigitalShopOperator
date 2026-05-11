// app-shell.jsx — 実プロダクト風シェル (サイドバーナビゲーション付き)

const SCREEN_MAP = {
  dash:   () => <OperatorDashboard />,
  stores: () => <StoresListView />,
  rev:    () => <ReviewReply />,
  cal:    () => <PostCalendar />,
  appr:   () => <ApprovalQueueView />,
  rep:    () => <MonthlyReport />,
  ai:     () => <AIChat />,
  comp:   () => <CompetitorsView />,
  tpl:    () => <Templates />,
  msg:    () => <MessagesView />,
  set:    () => <SettingsView />,
  help:   () => <HelpCenter />,
  audit:  () => <AuditLog />,
  plan:   () => <PlanManagement />,
};

const AppShell = () => {
  const [active, setActive] = useLocalState("dso:active", "dash");

  const navigate = (id) => {
    if (SCREEN_MAP[id]) setActive(id);
  };

  /* Register global navigation helper */
  React.useEffect(() => {
    window.__setScreen = navigate;
    return () => { delete window.__setScreen; };
  }, []);

  const ScreenComponent = SCREEN_MAP[active] || SCREEN_MAP.dash;

  return (
    <div style={{
      display: "flex", height: "100vh", width: "100vw",
      background: "var(--bg)", fontFamily: "var(--font-jp)",
      overflow: "hidden",
    }}>
      <Sidebar active={active} onSelect={navigate} w={224} />
      <main style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
        <ScreenComponent />
      </main>

      {/* Global overlays — always rendered on top */}
      <NotificationCenter />
      <CommandPalette onNavigate={navigate} />
      <OnboardingWizard />
      <AIChatFab />
    </div>
  );
};

window.AppShell = AppShell;
