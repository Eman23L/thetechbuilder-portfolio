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
          className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-bg px-5 pb-8 pt-5 md:hidden"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-bold text-ink">{portfolio.brand}</span>
            <button
              type="button"
              aria-label="Close menu"
              className="grid size-11 place-items-center rounded-full border border-line-strong bg-white text-ink"
              onClick={onClose}
            >
              <X className="size-5" />
            </button>
          </div>
          <nav className="mt-10 flex flex-col gap-2" aria-label="Mobile">
            {navItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={onClose}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + index * 0.05 }}
                className="card rounded-2xl px-5 py-4 font-display text-2xl font-bold text-ink"
              >
                {item.label}
              </motion.a>
            ))}
          </nav>
          <a
            href={`mailto:${portfolio.email}`}
            className="mt-auto inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-white"
          >
            Let&apos;s talk <ArrowUpRight className="size-5" />
          </a>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
