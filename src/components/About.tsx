import Counter from "@/components/Counter";
import SectionHeading from "@/components/SectionHeading";
import SectionReveal from "@/components/SectionReveal";
import Spotlight from "@/components/Spotlight";
import { portfolio } from "@/data/portfolio";

export default function About() {
  return (
    <SectionReveal id="about" className="section-shell py-16 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <SectionHeading
          index="01"
          label="About"
          className="mb-0 sm:mb-0"
          title={
            <>
              Engineering background. <span className="text-gradient">Product mindset.</span>
            </>
          }
        />
        <div className="lg:pt-10">
          <p className="font-display text-xl font-medium leading-relaxed text-ink sm:text-2xl">{portfolio.summary}</p>
          <div className="mt-6 grid gap-5 text-[16.5px] leading-relaxed text-muted">
            {portfolio.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {portfolio.stats.map((stat, i) => (
          <Spotlight key={stat.label} className="overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-7">
            <div className="flex items-center justify-between font-mono text-[11px] text-muted">
              <span>0{i + 1}</span>
              <span className="h-1 w-8 overflow-hidden rounded-full bg-line">
                <span className="block h-full w-2/3 bg-accent" />
              </span>
            </div>
            <dd className="mt-8 font-display text-5xl font-bold leading-none text-ink sm:text-6xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </dd>
            <dt className="mt-3 text-sm text-muted">{stat.label}</dt>
          </Spotlight>
        ))}
      </dl>
    </SectionReveal>
  );
}
