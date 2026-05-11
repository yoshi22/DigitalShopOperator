type SparkProps = {
  data?: number[];
  w?: number;
  h?: number;
  color?: string;
};

export default function Spark({ data = [3,4,3,5,6,5,7,8,7,9,10,12], w = 80, h = 24, color = "var(--p-500)" }: SparkProps) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * (w - 2) + 1;
    const y = h - 1 - ((v - min) / Math.max(1, max - min)) * (h - 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const area = `M1,${h-1} L${pts.split(" ").join(" L ")} L${w-1},${h-1} Z`;
  return (
    <svg width={w} height={h} style={{ display: "block" }}>
      <path d={area} fill={color} opacity=".12" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
