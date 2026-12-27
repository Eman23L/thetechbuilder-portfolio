"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { navItems, portfolio } from "@/data/portfolio";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-bg/95 px-5 pb-8 pt-5 backdrop-blur-2xl md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="tech-grid pointer-events-none absolute inset-0 -z-10" />
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm text-accent">tb_ / menu</span>
            <button
              type="button"
              aria-label="Close menu"
              className="grid size-10 place-items-center rounded-xl border border-line-strong text-ink"
              onClick={onClose}
            >
              <X className="size-[18px]" />
            </button>
          </div>
          <nav className="mt-12 flex flex-col" aria-label="Mobile">
            {navItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={onClose}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + index * 0.05 }}
                className="flex items-baseline gap-4 border-b border-line py-4 font-display text-4xl font-semibold text-ink"
              >
                <span className="font-mono text-xs font-normal text-accent">0{index + 1}</span>
                {item.label}
              </motion.a>
            ))}
          </nav>
          <a
            href={`mailto:${portfolio.email}`}
            className="mt-auto inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-accent text-lg font-semibold text-on-accent"
          >
            Hire me <ArrowUpRight className="size-5" />
          </a>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
