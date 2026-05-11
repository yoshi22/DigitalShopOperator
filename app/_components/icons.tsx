import type { CSSProperties } from "react";

type IconProps = {
  d: string | string[];
  size?: number;
  fill?: string;
  stroke?: string;
  sw?: number;
  style?: CSSProperties;
};

export const Icon = ({ d, size = 16, fill = "none", stroke = "currentColor", sw = 1.6, style }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke}
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

export const I = {
  home:  <Icon d="M3 11l9-7 9 7v9a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z" />,
  store: <Icon d={["M3 9l1.5-4h15L21 9", "M3 9v11h18V9", "M3 9h18", "M9 20v-6h6v6"]} />,
  chat:  <Icon d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z" />,
  cal:   <Icon d={["M3 7h18v13H3z","M3 11h18","M8 3v4","M16 3v4"]} />,
  check: <Icon d={["M4 12l5 5 11-11"]} />,
  doc:   <Icon d={["M6 3h9l5 5v13H6z","M14 3v6h6"]} />,
  chart: <Icon d={["M3 21h18","M6 17v-5","M11 17V8","M16 17v-9","M21 17V5"]} />,
  layers:<Icon d={["M12 3l9 5-9 5-9-5 9-5z","M3 13l9 5 9-5","M3 18l9 5 9-5"]} />,
  cog:   <Icon d={["M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z","M19.4 14a7.97 7.97 0 0 0 0-4l2-1.5-2-3.4-2.4.8a8 8 0 0 0-3.4-2L13 1.5h-4L8.4 4a8 8 0 0 0-3.4 2L2.6 5.1.6 8.5l2 1.5a7.97 7.97 0 0 0 0 4l-2 1.5 2 3.4 2.4-.8a8 8 0 0 0 3.4 2l.6 2.4h4l.6-2.4a8 8 0 0 0 3.4-2l2.4.8 2-3.4z"]} sw={1.3} />,
  search:<Icon d={["M21 21l-4.3-4.3","M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15z"]} />,
  bell:  <Icon d={["M18 16V11a6 6 0 0 0-12 0v5l-2 2h16z","M10 21a2 2 0 0 0 4 0"]} />,
  arrowR:<Icon d="M5 12h14M13 5l7 7-7 7" />,
  arrowUp:<Icon d="M12 19V5M5 12l7-7 7 7" />,
  arrowDn:<Icon d="M12 5v14M5 12l7 7 7-7" />,
  star:  <Icon d="M12 3l2.9 5.9 6.6.9-4.8 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.5 9.8l6.6-.9z" fill="currentColor" stroke="none" />,
  warn:  <Icon d={["M12 3L2 21h20z","M12 10v4","M12 18v.5"]} />,
  edit:  <Icon d={["M4 20l4-1 11-11-3-3L5 16z","M14 6l3 3"]} />,
  ext:   <Icon d={["M14 4h6v6","M20 4l-9 9","M5 7v12h12V13"]} />,
  google:<Icon d={["M21 12.2c0-.7 0-1.4-.2-2H12v3.8h5c-.2 1.2-.9 2.2-1.9 2.9v2.4h3.1c1.8-1.7 2.8-4.1 2.8-7.1z","M12 21c2.6 0 4.7-.9 6.3-2.3l-3.1-2.4c-.9.6-2 .9-3.2.9-2.5 0-4.5-1.6-5.3-3.9H3.6v2.4A9 9 0 0 0 12 21z","M6.7 13.3a5.4 5.4 0 0 1 0-3.4V7.5H3.6a9 9 0 0 0 0 8.1z","M12 6.6c1.4 0 2.7.5 3.6 1.4l2.7-2.7A9 9 0 0 0 12 3a9 9 0 0 0-8.4 4.5l3.1 2.4C7.5 8.2 9.5 6.6 12 6.6z"]} fill="currentColor" stroke="none" sw={0} />,
  insta: <Icon d={["M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z","M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z","M17.5 6.5h.01"]} />,
  line:  <Icon d={["M21 11c0-4.4-4-8-9-8s-9 3.6-9 8c0 4 3.3 7.3 7.7 7.9.3.1.7.2.8.5l-.1 1.5c0 .4.3.6.7.4 0 0 5.5-3.2 7.5-5.5C20.3 14.4 21 12.8 21 11z","M8 10v3h2","M10 10h2","M11 10v3","M14 10v3h2","M14 11h1.5"]} sw={1.3} />,
  globe: <Icon d={["M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z","M3 12h18","M12 3a14 14 0 0 1 0 18","M12 3a14 14 0 0 0 0 18"]} />,
  pin:   <Icon d={["M12 21s7-7.5 7-12a7 7 0 0 0-14 0c0 4.5 7 12 7 12z","M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"]} />,
  phone: <Icon d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 13l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 5a2 2 0 0 1 2-2z" />,
  filter:<Icon d="M3 5h18l-7 9v5l-4 2v-7z" />,
  plus:  <Icon d="M12 5v14M5 12h14" />,
  more:  <Icon d={["M5 12h.01","M12 12h.01","M19 12h.01"]} sw={2.5} />,
  user:  <Icon d={["M4 21a8 8 0 0 1 16 0","M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"]} />,
  scissors:<Icon d={["M6 6a3 3 0 1 0 6 0 3 3 0 0 0-6 0z","M6 18a3 3 0 1 0 6 0 3 3 0 0 0-6 0z","M9 9l11 11","M20 4l-9 9"]} />,
  sparkle:<Icon d={["M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z","M19 17l.6 1.8L21 19l-1.4.6L19 21l-.6-1.4L17 19l1.4-.6z"]} />,
  download:<Icon d={["M12 4v12","M6 11l6 6 6-6","M4 20h16"]} />,
};
