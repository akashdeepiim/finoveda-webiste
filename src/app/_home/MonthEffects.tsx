"use client";
import { useEffect } from "react";
import { initMonth } from "./month";

/** The month deck and module cards on pages other than home. */
export default function MonthEffects() {
  useEffect(() => {
    const offs: (() => void)[] = [];
    initMonth(offs, matchMedia("(prefers-reduced-motion: reduce)").matches, matchMedia("(hover: hover) and (pointer: fine)").matches);
    return () => offs.forEach(f => { try { f(); } catch { /* gone */ } });
  }, []);
  return null;
}
