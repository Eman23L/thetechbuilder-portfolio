"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";

type Line = { kind: "cmd" | "out" | "ok"; text: string };

const script: Line[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: `${portfolio.name.toLowerCase().replace(" ", "_")} · software engineer` },
  { kind: "cmd", text: "ls ./shipped" },
  { kind: "out", text: "soro-yoruba  getflow  ai-receptionist  staff-tracker  signal-radar  futureme" },
  { kind: "cmd", text: "status --now" },
  { kind: "ok", text: "available for new projects" },
];

/** A small terminal that types out a short intro, line by line. */
export default function Terminal() {
  const [lineIndex, setLineIndex] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setLineIndex(script.length));
      return () => cancelAnimationFrame(id);
    }
    if (lineIndex >= script.length) return;
    const line = script[lineIndex];
    if (line.kind !== "cmd") {
      const id = window.setTimeout(() => {
        setLineIndex((i) => i + 1);
        setChars(0);
      }, 380);
      return () => window.clearTimeout(id);
    }
    if (chars < line.text.length) {
      const id = window.setTimeout(() => setChars((c) => c + 1), 55);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => {
      setLineIndex((i) => i + 1);
      setChars(0);
    }, 300);
    return () => window.clearTimeout(id);
  }, [lineIndex, chars]);

  const done = lineIndex >= script.length;

  return (
    <div className="overflow-hidden rounded-2xl border border-line-strong bg-[#070a0e]/90 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[11px] text-muted">~/thetechbuilder — zsh</span>
      </div>
      <div className="min-h-[188px] space-y-1.5 p-4 font-mono text-[12.5px] leading-relaxed sm:text-[13px]" aria-label="Intro terminal">
        {script.slice(0, Math.min(lineIndex + 1, script.length)).map((line, i) => {
          const active = i === lineIndex && !done;
          const text = line.kind === "cmd" && active ? line.text.slice(0, chars) : line.text;
          if (line.kind === "cmd") {
            return (
              <p key={i} className="text-ink">
                <span className="text-accent">❯</span> <span className="text-accent-2">~</span> {text}
                {active ? <span className="ml-0.5 inline-block h-[1.05em] w-[7px] translate-y-[2px] animate-blink bg-accent" /> : null}
              </p>
            );
          }
          if (i > lineIndex - 1 && !done && i === lineIndex) return null;
          return (
            <p key={i} className={line.kind === "ok" ? "text-accent" : "text-muted"}>
              {line.kind === "ok" ? "● " : ""}
              {line.text}
            </p>
          );
        })}
        {done ? (
          <p className="text-ink">
            <span className="text-accent">❯</span> <span className="text-accent-2">~</span>{" "}
            <span className="inline-block h-[1.05em] w-[7px] translate-y-[2px] animate-blink bg-accent" />
          </p>
        ) : null}
      </div>
    </div>
  );
}
