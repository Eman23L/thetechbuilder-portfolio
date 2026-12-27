"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import MobileMenu from "@/components/MobileMenu";
import { navItems, portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function UkClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: "Europe/London",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="hidden items-center gap-2 font-mono text-[11px] text-muted lg:inline-flex">
      <span className="relative flex size-1.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
        <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
      </span>
      UK <span className="w-[58px] tabular-nums text-ink">{time ?? "--:--:--"}</span>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={cn(
            "relative mx-auto flex h-14 max-w-[1200px] items-center justify-between overflow-hidden rounded-2xl border px-2 transition-all duration-300",
            scrolled
              ? "border-line-strong bg-[#070a0e]/80 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <a href="#top" className="group flex items-center gap-3 rounded-xl pr-3" aria-label={`${portfolio.brand} home`}>
            <span className="relative grid size-10 place-items-center rounded-xl border border-accent/40 bg-accent/10 font-mono text-[13px] font-bold text-accent shadow-[0_0_24px_-6px_rgba(196,255,58,0.6)] transition group-hover:bg-accent group-hover:text-on-accent">
              tb_
            </span>
            <span className="hidden font-display text-[15px] font-semibold tracking-tight text-ink sm:block">
              {portfolio.brand}
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors",
                  active === item.href ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {active === item.href ? (
                  <span className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
                ) : null}
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <UkClock />
            <a
              href={`mailto:${portfolio.email}`}
              className="hidden h-10 items-center gap-1.5 rounded-xl bg-accent px-4 text-[14px] font-semibold text-on-accent shadow-[0_0_30px_-8px_rgba(196,255,58,0.8)] transition hover:brightness-110 active:scale-[0.98] sm:inline-flex"
            >
              Hire me <ArrowUpRight className="size-4" />
            </a>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              className="grid size-10 place-items-center rounded-xl border border-line-strong text-ink md:hidden"
              onClick={() => setOpen(true)}
            >
              <Menu className="size-[18px]" />
            </button>
          </div>

          <span
            className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-accent via-accent-2 to-accent-3 transition-[width] duration-150"
            style={{ width: `${progress * 100}%`, opacity: scrolled ? 1 : 0 }}
            aria-hidden="true"
          />
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
