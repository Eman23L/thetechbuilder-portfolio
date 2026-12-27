"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download, MapPin, ShieldCheck, UserRound } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import NetworkCanvas from "@/components/NetworkCanvas";
import Terminal from "@/components/Terminal";
import { portfolio } from "@/data/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;

function RotatingWord() {
  const words = portfolio.rotatingWords;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), 2400);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    <span className="relative block h-[1.3em] overflow-hidden">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          className="text-gradient absolute left-0 top-0 whitespace-nowrap pb-1"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Portrait() {
  const [missing, setMissing] = useState(false);
  return (
    <div className="hud relative aspect-[4/5] w-full">
      <span className="hud-corner -left-2 -top-2 border-l-2 border-t-2" />
      <span className="hud-corner -right-2 -top-2 border-r-2 border-t-2" />
      <span className="hud-corner -bottom-2 -left-2 border-b-2 border-l-2" />
      <span className="hud-corner -bottom-2 -right-2 border-b-2 border-r-2" />
      <div className="relative size-full overflow-hidden rounded-2xl border border-line-strong bg-surface-2">
        {missing ? (
          <div className="grid size-full place-items-center text-muted">
            <UserRound className="size-20" />
          </div>
        ) : (
          <Image
            src="/images/profile.jpg"
            alt={`${portfolio.name} headshot`}
            fill
            priority
            sizes="(max-width: 1024px) 360px, 360px"
            className="object-cover grayscale-[15%] contrast-[1.05]"
            onError={() => setMissing(true)}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
        <div className="absolute inset-x-0 top-0 h-[10%] animate-scan bg-gradient-to-b from-transparent via-accent/25 to-transparent" />
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-wider text-ink/80">
          <span>ID · E.BAMGBALA</span>
          <span className="text-accent">● Online</span>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 sm:pt-32">
      <div className="tech-grid pointer-events-none absolute inset-0 -z-20" />
      <NetworkCanvas className="absolute inset-0 -z-10 size-full opacity-70" />
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 size-[520px] rounded-full bg-accent-2/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-60 -z-10 size-[480px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="section-shell grid items-center gap-14 pb-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:pb-28">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent/[0.07] py-1.5 pl-2 pr-4 font-mono text-xs text-ink"
          >
            <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase text-on-accent">Open</span>
            Available for new projects &amp; roles
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-7 font-display text-[length:clamp(2.9rem,8.5vw,5.6rem)] font-bold leading-[0.98] text-ink"
          >
            {portfolio.name}
            <span className="text-accent">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="mt-6 font-display text-2xl font-medium leading-snug text-ink/90 sm:text-[2rem]"
          >
            Software engineer building
            <RotatingWord />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            I turn messy, manual processes into fast, reliable software: production platforms, AI-powered tools and
            dashboards that people actually use.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#projects"
              className="group inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-[15px] font-semibold text-on-accent shadow-[0_0_40px_-10px_rgba(196,255,58,0.9)] transition hover:brightness-110 active:scale-[0.98]"
            >
              View my work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={portfolio.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-line-strong bg-surface/60 px-6 py-3.5 text-[15px] font-semibold text-ink backdrop-blur transition hover:border-accent/60 hover:text-accent"
            >
              <Download className="size-4" /> Download CV
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs text-muted"
          >
            <li className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent-2" />
              {portfolio.currently.role} @ {portfolio.currently.organisation}
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-3.5 text-accent" /> {portfolio.clearance}
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-3.5 text-accent-3" /> {portfolio.location}
            </li>
          </motion.ul>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-[360px] pb-44 lg:mr-0"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
        >
          <Portrait />
          <div className="absolute -bottom-0 -left-4 right-4 animate-float sm:-left-20 sm:right-10">
            <Terminal />
          </div>
        </motion.div>
      </div>

      <TechMarquee />
    </section>
  );
}

function TechMarquee() {
  const items = portfolio.skills.slice(0, 16);
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((skill) => (
        <span key={skill} className="flex items-center gap-6 pr-6 font-mono text-sm text-muted">
          <span className="text-accent/70">{"//"}</span>
          {skill}
        </span>
      ))}
    </div>
  );
  return (
    <div className="border-y border-line bg-surface/50 py-4 backdrop-blur" aria-hidden="true">
      <div className="marquee-mask flex overflow-hidden">
        <div className="flex animate-marquee">
          {row}
          {row}
        </div>
      </div>
    </div>
  );
}
