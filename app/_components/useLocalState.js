"use client";
import { useState, useEffect } from "react";

export function useLocalState(key, initial) {
  const [val, setVal] = useState(initial);

  useEffect(() => {
    try {
      const s = localStorage.getItem(key);
      if (s !== null) setVal(JSON.parse(s));
    } catch {}
  }, [key]);

  const set = (v) => {
    setVal(prev => {
      const next = typeof v === "function" ? v(prev) : v;
      try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
      return next;
    });
  };

  return [val, set];
}
