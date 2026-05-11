import { I } from "./icons";
import { cloneElement } from "react";

export default function Stars({ value = 5, size = 12, color = "#D9A23B" }) {
  return (
    <span style={{ display: "inline-flex", gap: 1, color }}>
      {[1,2,3,4,5].map(i =>
        <span key={i} style={{ opacity: i <= value ? 1 : .25, display: "inline-flex" }}>
          {cloneElement(I.star, { size })}
        </span>)}
    </span>
  );
}
