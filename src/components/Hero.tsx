"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, Download, MapPin, Rocket, ShieldCheck, UserRound } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { GearCluster } from "@/components/Gear";
import NetworkCanvas from "@/components/NetworkCanvas";
import { portfolio } from "@/data/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;

function RotatingWord() {
  const words = portfolio.rotatingWords;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), 2600);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    <span className="relative block h-[1.25em] overflow-hidden">
      <AnimatePresence initial={false}>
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
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] border-[6px] border-white bg-primary-soft shadow-[0_30px_60px_-25px_rgba(27,34,54,0.45)]">
      {missing ? (
        <div className="grid size-full place-items-center text-primary">
          <UserRound className="size-20" />
        </div>
      ) : (
        <Image
          src="/images/profile.jpg"
          alt={`${portfolio.name} headshot`}
          fill
          priority
          sizes="(max-width: 1024px) 360px, 360px"
          className="object-cover"
          onError={() => setMissing(true)}
        />
      )}
    </div>
  );
}

export default function Hero() {
  const liveCount = portfolio.stats.find((s) => s.label.startsWith("Live"))?.value ?? 6;

  return (
    <section id="top" className="relative isolate overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28">
      <div className="dot-bg pointer-events-none absolute inset-0 -z-20" />
      <NetworkCanvas className="absolute inset-0 -z-10 size-full opacity-70 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000_40%,transparent_85%)]" />
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 size-[460px] animate-blob rounded-full bg-primary/15 blur-[90px]" />
      <div className="pointer-events-none absolute -right-24 top-40 -z-10 size-[420px] animate-blob rounded-full bg-warm/20 blur-[90px] [animation-delay:-6s]" />

      <div className="section-shell grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-mint" />
            </span>
            Available for new projects &amp; roles
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-7 font-display text-[length:clamp(2.6rem,6.6vw,4.6rem)] font-extrabold leading-[1.05] text-ink"
          >
            Hi, I&apos;m Emmanuel
            <span className="mt-1 block text-[0.62em] font-bold leading-tight text-ink/90">
              I build
              <RotatingWord />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            I&apos;m a software engineer who turns messy, manual work into simple, reliable tools, from websites and apps
            to dashboards and smart automations that people enjoy using.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#projects"
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-7 text-base font-semibold text-white shadow-[0_12px_30px_-12px_rgba(47,107,255,0.8)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-12px_rgba(47,107,255,0.8)] active:scale-[0.98]"
            >
              See my work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={portfolio.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-line-strong bg-white px-7 text-base font-semibold text-ink transition hover:-translate-y-0.5 hover:border-ink/40"
            >
              <Download className="size-4" /> Download CV
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-10 flex flex-wrap gap-2.5 text-sm text-ink"
          >
            <li className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1.5">
              <BriefcaseBusiness className="size-4 text-primary" />
              {portfolio.currently.role} at {portfolio.currently.organisation}
            </li>
            <li className="inline-flex items-center gap-2 rounded-full bg-mint-soft px-3.5 py-1.5">
              <ShieldCheck className="size-4 text-mint" /> {portfolio.clearance}
            </li>
            <li className="inline-flex items-center gap-2 rounded-full bg-warm-soft px-3.5 py-1.5">
              <MapPin className="size-4 text-warm" /> {portfolio.location}
            </li>
          </motion.ul>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-[340px] lg:mr-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
        >
          <Portrait />
          <GearCluster className="pointer-events-none absolute -right-10 -top-16 z-10 w-[170px] drop-shadow-[0_8px_16px_rgba(27,34,54,0.18)] sm:-right-20 sm:-top-20 sm:w-[210px]" />

          <div className="card absolute -left-6 bottom-10 flex animate-float items-center gap-3 rounded-2xl px-4 py-3 sm:-left-16">
            <span className="grid size-10 place-items-center rounded-xl bg-warm-soft text-warm">
              <Rocket className="size-5" />
            </span>
            <span>
              <span className="block font-display text-lg font-extrabold leading-none text-ink">{liveCount} live sites</span>
              <span className="text-xs text-muted">and counting</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
