"use client";

import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { useState } from "react";
import { GearCluster } from "@/components/Gear";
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
      <div className="relative isolate overflow-hidden rounded-[36px] bg-gradient-to-br from-[#2f6bff] via-[#4a5dff] to-[#7c5cff] px-6 py-16 text-white shadow-[0_30px_60px_-30px_rgba(47,107,255,0.8)] sm:px-12 sm:py-20 lg:px-16">
        <span className="spin-ring [--primary:#ffffff] [--warm:#ffd2b0]" aria-hidden="true" />
        <GearCluster className="absolute -bottom-10 -right-10 -z-10 w-[300px] opacity-25 mix-blend-soft-light sm:w-[380px]" />
        <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-semibold">
          <span className="size-1.5 rounded-full bg-white" />
          Get in touch
        </p>
        <h2 className="mt-6 max-w-3xl font-display text-[length:clamp(2.3rem,5.5vw,4rem)] font-extrabold leading-[1.08]">
          Have an idea? Let&apos;s build it together.
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
          Whether it&apos;s a website, an app or a process that eats up your week, tell me about it and I&apos;ll show you
          how I&apos;d make it simpler.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`mailto:${portfolio.email}`}
            className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-white px-7 text-base font-semibold text-primary transition hover:-translate-y-0.5 active:scale-[0.98]"
          >
            Email me
            <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/40 px-6 text-[15px] font-medium transition hover:bg-white/10"
            aria-live="polite"
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            {copied ? "Copied!" : portfolio.email}
          </button>
        </div>

        <div className="mt-12 flex flex-wrap gap-3 border-t border-white/20 pt-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm font-semibold transition hover:bg-white/20"
            >
              {link.label}
              <link.icon className="size-4" />
            </a>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
