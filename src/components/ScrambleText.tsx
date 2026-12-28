"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const glyphs = "!<>-_\\/[]{}=+*^?#01ABCDEF";

/** Text that "decrypts" from random glyphs the first time it scrolls into view. */
export default function ScrambleText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let raf = 0;
    const total = 26;
    const tick = () => {
      frame += 1;
      const revealed = Math.floor((frame / total) * text.length);
      setOutput(
        text
          .split("")
          .map((ch, i) => (i < revealed || ch === " " ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]))
          .join(""),
      );
      if (frame < total) raf = requestAnimationFrame(tick);
      else setOutput(text);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, text]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{output}</span>
    </span>
  );
}
