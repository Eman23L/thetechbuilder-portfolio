"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const DURATION = 2600;

/**
 * Counts up from 0 to `value` each time it scrolls into view,
 * and resets when it leaves so the count replays on the way back.
 */
export default function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: 0.8 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let raf = 0;
    if (!inView) {
      raf = requestAnimationFrame(() => setDisplay(0));
      return () => cancelAnimationFrame(raf);
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      raf = requestAnimationFrame(() => setDisplay(value));
      return () => cancelAnimationFrame(raf);
    }
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min((now - start) / DURATION, 1);
      // ease-in-out so the early numbers are visible, then it settles gently
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setDisplay(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      <span className="text-warm">{suffix}</span>
    </span>
  );
}
