import { ArrowUp } from "lucide-react";
import Gear from "@/components/Gear";
import { navItems, portfolio } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="section-shell pb-10 pt-8">
      <div className="flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="relative grid size-10 place-items-center rounded-full bg-primary text-white">
            <Gear teeth={10} className="absolute size-8 text-white/20" />
            <span className="relative font-display text-sm font-extrabold">tb</span>
          </span>
          <div>
            <p className="font-display text-sm font-bold text-ink">{portfolio.brand}</p>
            <p className="text-xs text-muted">© {new Date().getFullYear()} {portfolio.name}</p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-[15px] text-muted transition hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#top"
          className="group inline-flex items-center gap-2 self-start rounded-full border border-line-strong bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:border-ink/40 md:self-auto"
        >
          Back to top <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
