"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import Gear from "@/components/Gear";
import MobileMenu from "@/components/MobileMenu";
import { navItems, portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [progress, setProgress] = useState(0);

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
            "relative mx-auto flex h-16 max-w-[1180px] items-center justify-between rounded-full border px-2.5 transition-all duration-300",
            scrolled
              ? "border-line bg-white/85 shadow-[0_10px_30px_-15px_rgba(27,34,54,0.3)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <a href="#top" className="group flex items-center gap-2.5 rounded-full pr-3" aria-label={`${portfolio.brand} home`}>
            <span className="relative grid size-11 place-items-center rounded-full bg-primary text-white shadow-[0_6px_16px_-6px_rgba(47,107,255,0.7)]">
              <Gear teeth={10} className="absolute size-9 text-white/20 transition-transform duration-700 group-hover:rotate-90" />
              <span className="relative font-display text-[15px] font-extrabold">tb</span>
            </span>
            <span className="hidden font-display text-[17px] font-bold tracking-tight text-ink sm:block">{portfolio.brand}</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-[15px] font-medium transition-colors",
                  active === item.href ? "bg-primary-soft text-primary" : "text-muted hover:text-ink",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${portfolio.email}`}
              className="hidden h-11 items-center gap-1.5 rounded-full bg-ink px-5 text-[15px] font-semibold text-white transition hover:bg-primary active:scale-[0.98] sm:inline-flex"
            >
              Let&apos;s talk <ArrowUpRight className="size-4" />
            </a>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              className="grid size-11 place-items-center rounded-full border border-line-strong bg-white text-ink md:hidden"
              onClick={() => setOpen(true)}
            >
              <Menu className="size-5" />
            </button>
          </div>
          <span
            className="pointer-events-none absolute inset-x-6 bottom-0 h-[2px] overflow-hidden rounded-full"
            style={{ opacity: scrolled ? 1 : 0 }}
            aria-hidden="true"
          >
            <span
              className="block h-full rounded-full bg-gradient-to-r from-primary via-violet to-warm"
              style={{ width: `${progress * 100}%` }}
            />
          </span>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
