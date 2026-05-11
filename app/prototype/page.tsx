export const metadata = {
  title: "Prototype Preview - デジタル店長",
};

export default function PrototypePage() {
  return (
    <main style={{ height: "100vh", background: "#f8f7f3" }}>
      <iframe
        title="Digital Shop Operator prototype"
        src="/prototype/index.html"
        style={{
          width: "100%",
          height: "100%",
          border: 0,
          display: "block",
          background: "#f8f7f3",
        }}
      />
    </main>
  );
}
