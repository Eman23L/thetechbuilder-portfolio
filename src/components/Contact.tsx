"use client";

import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { useState } from "react";
import NetworkCanvas from "@/components/NetworkCanvas";
import SectionReveal from "@/components/SectionReveal";
import { portfolio } from "@/data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${portfolio.email}`;
    }
  };

  const links = [
    { label: "GitHub", href: `${portfolio.github}?tab=repositories`, icon: ArrowUpRight },
    { label: "LinkedIn", href: portfolio.linkedin, icon: ArrowUpRight },
    { label: "Download CV", href: portfolio.cvPath, icon: Download },
  ];

  return (
    <SectionReveal id="contact" className="section-shell py-16">
      <div className="relative isolate overflow-hidden rounded-3xl border border-line bg-surface px-6 py-16 sm:px-12 sm:py-20 lg:px-16">
        <span className="spin-ring" aria-hidden="true" />
        <NetworkCanvas className="absolute inset-0 -z-10 size-full opacity-40" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 -z-10 size-[420px] rounded-full bg-accent/15 blur-[100px]" />
        <div className="pointer-events-none absolute -left-20 -top-40 -z-10 size-[420px] rounded-full bg-accent-2/20 blur-[100px]" />

        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
          <span className="text-accent">06</span>
          <span className="h-px w-10 bg-gradient-to-r from-accent to-transparent" />
          Contact
        </p>
        <h2 className="mt-6 max-w-3xl font-display text-[length:clamp(2.5rem,6.5vw,5rem)] font-bold leading-[1] text-ink">
          Let&apos;s build something <span className="text-gradient">useful.</span>
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Got a manual process, a messy dataset or a product idea? Tell me about it and I&apos;ll come back with how
          I&apos;d build it.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`mailto:${portfolio.email}`}
            className="group inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-accent px-7 text-base font-semibold text-on-accent shadow-[0_0_40px_-10px_rgba(196,255,58,0.9)] transition hover:brightness-110 active:scale-[0.98]"
          >
            Start a conversation
            <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex h-14 items-center justify-center gap-2 rounded-xl border border-line-strong bg-bg/50 px-6 font-mono text-sm text-ink backdrop-blur transition hover:border-accent/60"
            aria-live="polite"
          >
            {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4 text-muted" />}
            {copied ? "Copied to clipboard" : portfolio.email}
          </button>
        </div>

        <div className="mt-14 flex flex-wrap gap-3 border-t border-line pt-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg border border-line bg-bg/40 px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent/60 hover:text-accent"
            >
              {link.label}
              <link.icon className="size-4 text-muted transition group-hover:text-accent" />
            </a>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
