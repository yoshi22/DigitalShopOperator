// Design tokens — ported from ../tokens.css
export const colors = {
  // Primary (Deep Green)
  p50:  "#EAF2EC",
  p100: "#C5DEC9",
  p200: "#9EC8A4",
  p300: "#72B178",
  p400: "#4E9A56",
  p500: "#2C6B49",
  p600: "#245A3D",
  p700: "#1C4830",
  p800: "#133622",

  // Neutrals
  bg:      "#F5F2EC",
  surface: "#FDFCFA",
  line:    "#E8E4DE",
  ink:     "#1A1A18",
  ink2:    "#3D3D38",
  muted:   "#8A8880",

  // Semantic
  ok:      "#2E7D52",
  okBg:    "#E8F5EE",
  warn:    "#B06A00",
  warnBg:  "#FFF3E0",
  risk:    "#C0392B",
  riskBg:  "#FDECEA",
  info:    "#1565C0",
  infoBg:  "#E3F2FD",
};

export const fonts = {
  jp:  "System",   // Noto Sans JP not needed in RN — system font covers Japanese
  num: "System",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 6,
  md: 10,
  lg: 14,
  full: 9999,
};
