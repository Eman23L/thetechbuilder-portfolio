import SectionHeading from "@/components/SectionHeading";
import SectionReveal from "@/components/SectionReveal";
import Spotlight from "@/components/Spotlight";
import { portfolio } from "@/data/portfolio";

export default function ExperienceTimeline() {
  return (
    <SectionReveal id="experience" className="section-shell py-16 sm:py-20">
      <SectionHeading
        index="05"
        label="Experience"
        title={
          <>
            The path <span className="text-gradient">so far.</span>
          </>
        }
      />
      <ol className="relative grid gap-5 pl-8 sm:pl-12">
        {/* Rail with a travelling light beam */}
        <span className="absolute bottom-2 left-[7px] top-2 w-px overflow-hidden bg-line-strong sm:left-[11px]" aria-hidden="true">
          <span className="absolute inset-x-0 top-0 h-1/4 animate-beam bg-gradient-to-b from-transparent via-accent to-transparent" />
        </span>
        {portfolio.timeline.map((item) => (
          <li key={`${item.title}-${item.organisation}`} className="relative">
            <span
              className="absolute -left-8 top-8 grid size-[15px] place-items-center rounded-full border border-accent/60 bg-bg sm:-left-12 sm:size-[23px]"
              aria-hidden="true"
            >
              <span className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(196,255,58,0.9)] sm:size-2" />
            </span>
            <Spotlight className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">{item.title}</h3>
                  <p className="mt-1 font-medium text-accent">{item.organisation}</p>
                </div>
                <span className="inline-flex w-fit shrink-0 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted">
                  {item.period}
                </span>
              </div>
              <div className="mt-5 grid gap-4 text-[16px] leading-relaxed text-muted">
                {item.detail.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {item.highlights ? (
                <ul className="mt-6 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-[15px] leading-snug text-ink/90">
                      <span className="mt-0.5 font-mono text-accent" aria-hidden="true">
                        ›
                      </span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              ) : null}
            </Spotlight>
          </li>
        ))}
      </ol>
    </SectionReveal>
  );
}
