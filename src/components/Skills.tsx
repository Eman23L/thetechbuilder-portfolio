import SectionHeading from "@/components/SectionHeading";
import SectionReveal from "@/components/SectionReveal";
import Spotlight from "@/components/Spotlight";
import { portfolio } from "@/data/portfolio";

export default function Skills() {
  const half = Math.ceil(portfolio.skills.length / 2);
  const rows = [portfolio.skills.slice(0, half), portfolio.skills.slice(half)];

  return (
    <SectionReveal id="skills" className="py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeading
          index="04"
          label="Toolkit"
          title={
            <>
              The stack behind <span className="text-gradient">the systems.</span>
            </>
          }
        />
      </div>

      <div className="mb-12 grid gap-3" aria-hidden="true">
        {rows.map((row, r) => (
          <div key={r} className="marquee-mask flex overflow-hidden">
            <div className={r === 0 ? "flex animate-marquee" : "flex animate-marquee-reverse"}>
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 gap-3 pr-3">
                  {row.map((skill) => (
                    <span
                      key={skill}
                      className="whitespace-nowrap rounded-lg border border-line bg-surface px-4 py-2.5 font-mono text-sm text-ink/80"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="section-shell grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.skillGroups.map((group, i) => (
          <Spotlight key={group.label} className="rounded-2xl border border-line bg-surface p-6">
            <p className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted">
              <span>{group.label}</span>
              <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-1.5 text-[14px] font-medium text-ink transition hover:border-accent/60 hover:text-accent"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Spotlight>
        ))}
      </div>
    </SectionReveal>
  );
}
