import { ArrowUp } from "lucide-react";
import { navItems, portfolio } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="section-shell pb-8 pt-10">
      <div className="flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg border border-accent/40 bg-accent/10 font-mono text-xs font-bold text-accent">
            tb_
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-ink">{portfolio.brand}</p>
            <p className="font-mono text-[11px] text-muted">© {new Date().getFullYear()} {portfolio.name}</p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-muted transition hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#top"
          className="group inline-flex items-center gap-2 self-start rounded-lg border border-line-strong px-3.5 py-2 text-sm font-semibold text-ink transition hover:border-accent/60 hover:text-accent md:self-auto"
        >
          Back to top <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
      <p className="mt-6 font-mono text-[11px] text-muted/70">
        {portfolio.domain} · Built with Next.js, TypeScript &amp; Tailwind CSS
      </p>
    </footer>
  );
}
