// @ts-nocheck
import Sidebar from "../_components/Sidebar";

export default function OperatorLayout({ children }) {
  return (
    <div style={{ display: "flex", height: "100vh", background: "var(--bg)", fontFamily: "var(--font-jp)", overflow: "hidden" }}>
      <Sidebar />
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
}
