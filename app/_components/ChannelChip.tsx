import { cloneElement } from "react";
import { I } from "./icons";

export const channelMap = {
  google: { label: "Google投稿", icon: I.google, color: "#3A6EBF", bg: "#EBF1FA" },
  insta:  { label: "Instagram", icon: I.insta,  color: "#A53A78", bg: "#F8ECF2" },
  line:   { label: "LINE",      icon: I.line,   color: "#06A12C", bg: "#E8F6EC" },
  web:    { label: "Webサイト",  icon: I.globe,  color: "#3A5A78", bg: "#ECF1F6" },
  lp:     { label: "キャンペーンLP", icon: I.sparkle, color: "#7A4FA3", bg: "#F0EAF5" },
};

type ChannelId = keyof typeof channelMap;

type ChannelChipProps = {
  id?: ChannelId | string | number;
  size?: "xs" | "sm" | "md";
};

export default function ChannelChip({ id, size = "md" }: ChannelChipProps) {
  if (!id) return null;
  const channelId = String(id) as ChannelId;
  const c = channelMap[channelId];
  if (!c) return null;
  const sm = size === "sm" || size === "xs";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: sm ? "2px 8px 2px 6px" : "4px 10px 4px 8px",
      background: c.bg, color: c.color,
      borderRadius: 999, fontSize: sm ? 10.5 : 11.5, fontWeight: 700,
    }}>
      <span style={{ width: sm ? 11 : 13, height: sm ? 11 : 13, display: "grid", placeItems: "center" }}>
        {cloneElement(c.icon, { size: sm ? 11 : 13 })}
      </span>
      {c.label}
    </span>
  );
}
