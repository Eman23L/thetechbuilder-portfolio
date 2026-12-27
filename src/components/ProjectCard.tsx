"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, Plus } from "lucide-react";
import { useState } from "react";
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

// Glow colours cycled across cards
const glows = ["#c4ff3a", "#4c8dff", "#9b6bff", "#2ee6c5", "#ff7a45", "#ff5fa2"];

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
  const glow = glows[index % glows.length];
  const [name, subtitle] = project.title.split(" - ");
  const number = String(index + 1).padStart(2, "0");
  const liveLinks = project.links ?? (isLink(project.live) ? [{ label: "Visit site", href: project.live }] : []);
  const isLive = liveLinks.length > 0;

  return (
    <Spotlight
      as="article"
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface",
        featured && "md:col-span-2 lg:grid lg:grid-cols-[1.1fr_1fr]",
      )}
    >
      {featured ? <span className="spin-ring" aria-hidden="true" /> : null}
      {/* Artwork panel */}
      <div
        className={cn(
          "relative isolate flex min-h-[210px] flex-col justify-between overflow-hidden border-b border-line p-6 sm:p-7",
          featured && "lg:min-h-[400px] lg:border-b-0 lg:border-r",
        )}
      >
        <div className="tech-grid absolute inset-0 -z-10 opacity-60" />
        <div
          className="absolute -right-16 -top-16 -z-10 size-72 rounded-full opacity-30 blur-3xl transition-all duration-700 group-hover:scale-125 group-hover:opacity-50"
          style={{ background: glow }}
        />
        <div
          className="absolute -bottom-24 left-10 -z-10 size-56 rounded-full opacity-15 blur-3xl"
          style={{ background: glows[(index + 2) % glows.length] }}
        />

        <div className="flex items-start justify-between gap-3 font-mono text-[11px]">
          <span className="rounded-md border border-line-strong bg-bg/50 px-2 py-1 uppercase tracking-wider text-ink/80 backdrop-blur">
            {project.category}
          </span>
          <span className="flex items-center gap-3">
            {isLive ? (
              <span className="inline-flex items-center gap-1.5 text-accent">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                </span>
                LIVE
              </span>
            ) : null}
            <span className="text-muted">#{number}</span>
          </span>
        </div>

        <div className="mt-12">
          {subtitle ? <p className="mb-2 font-mono text-xs text-muted">{subtitle}</p> : null}
          <h3
            className={cn(
              "font-display font-bold leading-[1.02] text-ink transition-transform duration-500 group-hover:translate-x-1",
              featured ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-[2.1rem]",
            )}
          >
            {name}
          </h3>
        </div>
      </div>

      {/* Body */}
      <div className={cn("flex flex-1 flex-col p-6 sm:p-7", featured && "lg:p-10")}>
        <p className={cn("text-[16.5px] leading-relaxed text-ink/90", featured && "lg:text-xl")}>{project.summary}</p>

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
            <li key={item} className="rounded-md border border-line bg-surface-2 px-2 py-1 font-mono text-[11px] text-muted">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line-strong px-3.5 text-sm font-semibold text-ink transition hover:border-accent/60 hover:text-accent"
          >
            <Plus className={cn("size-4 transition-transform duration-300", open && "rotate-45")} />
            {open ? "Less" : "Details"}
          </button>
          {liveLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-accent px-3.5 text-sm font-semibold text-on-accent transition hover:brightness-110"
            >
              {link.label} <ArrowUpRight className="size-4" />
            </a>
          ))}
          {isLink(project.github) ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-muted transition hover:text-ink"
            >
              <Code2 className="size-4" /> Source
            </a>
          ) : null}
        </div>
      </div>
    </Spotlight>
  );
}
