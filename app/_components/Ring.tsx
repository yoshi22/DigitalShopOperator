import type { CSSProperties } from "react";

type RingProps = {
  value?: number;
  size?: number;
};

type RingStyle = CSSProperties & {
  "--val": number;
  "--size": string;
};

export default function Ring({ value = 72, size = 84 }: RingProps) {
  return (
    <div className="tc-ring" style={{ "--val": value, "--size": `${size}px` } as RingStyle}>
      <span>{value}</span>
    </div>
  );
}
