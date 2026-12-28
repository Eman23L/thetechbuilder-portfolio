"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Code2 } from "lucide-react";
import { useState } from "react";
import Gear from "@/components/Gear";
import Spotlight from "@/components/Spotlight";
import { cn } from "@/lib/utils";

type Project = {
  title: string;
  category: string;
  summary?: string;
  description: string;
  stack: readonly string[];
  github?: string;
  live?: string;
  links?: readonly { label: string; href: string }[];
};

// Soft colour themes cycled across cards
const themes = [
  { panel: "from-[#e8efff] to-[#d9e4ff]", gear: "text-primary/15", chip: "text-primary" },
  { panel: "from-[#fff0e4] to-[#ffe2cc]", gear: "text-warm/20", chip: "text-warm" },
  { panel: "from-[#e3f6ee] to-[#cdeee0]", gear: "text-mint/20", chip: "text-mint" },
  { panel: "from-[#efebff] to-[#e1d9ff]", gear: "text-violet/15", chip: "text-violet" },
];

const isLink = (value?: string): value is string =>
  Boolean(value && (value.startsWith("http://") || value.startsWith("https://")));

export default function ProjectCard({
  project,
  index,
  featured = false,
}: {
  project: Project;
  index: number;
  featured?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const theme = themes[index % themes.length];
  const [name, subtitle] = project.title.split(" - ");
  const liveLinks = project.links ?? (isLink(project.live) ? [{ label: "Visit site", href: project.live }] : []);

  return (
    <Spotlight
      as="article"
      className={cn(
        "card card-hover spotlight group flex flex-col overflow-hidden rounded-3xl",
        featured && "md:col-span-2 lg:grid lg:grid-cols-[1.05fr_1fr]",
      )}
    >
      {featured ? <span className="spin-ring" aria-hidden="true" /> : null}
      <div
        className={cn(
          "relative isolate flex min-h-[200px] flex-col justify-between overflow-hidden bg-gradient-to-br p-6 sm:p-7",
          theme.panel,
          featured && "lg:min-h-[380px]",
        )}
      >
        <Gear
          teeth={16}
          className={cn(
            "absolute -bottom-14 -right-10 -z-10 size-48 transition-transform duration-[1200ms] ease-out group-hover:rotate-[60deg]",
            theme.gear,
          )}
        />
        <div className="flex items-start justify-between gap-3">
          <span className={cn("rounded-full bg-white/80 px-3 py-1 text-xs font-semibold shadow-sm", theme.chip)}>
            {project.category}
          </span>
          {liveLinks.length ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-mint shadow-sm">
              <span className="size-1.5 rounded-full bg-mint" /> Live
            </span>
          ) : null}
        </div>
        <div className="mt-10">
          <h3
            className={cn(
              "font-display font-extrabold leading-[1.08] text-ink",
              featured ? "text-4xl sm:text-5xl" : "text-[1.75rem] sm:text-3xl",
            )}
          >
            {name}
          </h3>
          {subtitle ? <p className="mt-1.5 text-[15px] font-medium text-ink/65">{subtitle}</p> : null}
        </div>
      </div>

      <div className={cn("flex flex-1 flex-col p-6 sm:p-7", featured && "lg:p-10")}>
        <p className={cn("text-[16.5px] leading-relaxed text-ink", featured && "lg:text-xl")}>{project.summary}</p>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="pt-4 text-[15px] leading-relaxed text-muted">{project.description}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <li key={item} className="rounded-full bg-surface-2 px-3 py-1 text-[13px] font-medium text-muted">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
          {liveLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-semibold text-white transition hover:bg-primary"
            >
              {link.label} <ArrowUpRight className="size-4" />
            </a>
          ))}
          {isLink(project.github) ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line-strong px-4 text-sm font-semibold text-ink transition hover:border-ink/40"
            >
              <Code2 className="size-4" /> Code
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex h-10 items-center gap-1 rounded-full px-3 text-sm font-semibold text-primary transition hover:bg-primary-soft"
          >
            {open ? "Show less" : "Read more"}
            <ChevronDown className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
          </button>
        </div>
      </div>
    </Spotlight>
  );
}
