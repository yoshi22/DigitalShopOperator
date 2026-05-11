export default function Ring({ value = 72, size = 84 }) {
  return (
    <div className="tc-ring" style={{ "--val": value, "--size": `${size}px` }}>
      <span>{value}</span>
    </div>
  );
}
