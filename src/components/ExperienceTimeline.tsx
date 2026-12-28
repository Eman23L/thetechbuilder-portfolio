import { Check } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import SectionReveal from "@/components/SectionReveal";
import { portfolio } from "@/data/portfolio";

const dots = ["bg-primary", "bg-warm", "bg-mint"];

export default function ExperienceTimeline() {
  return (
    <SectionReveal id="experience" className="section-shell py-14 sm:py-20">
      <SectionHeading
        label="Experience"
        title={
          <>
            My journey <span className="text-gradient">so far.</span>
          </>
        }
      />
      <ol className="relative grid gap-5 pl-8 sm:pl-12">
        <span className="absolute bottom-6 left-[9px] top-6 w-0.5 rounded-full bg-gradient-to-b from-primary via-warm to-mint opacity-40 sm:left-[13px]" aria-hidden="true" />
        <span className="absolute bottom-6 left-[8px] top-6 w-1 overflow-hidden rounded-full sm:left-[12px]" aria-hidden="true">
          <span className="absolute inset-x-0 top-0 h-1/4 animate-beam rounded-full bg-gradient-to-b from-transparent via-primary to-transparent" />
        </span>
        {portfolio.timeline.map((item, i) => (
          <li key={`${item.title}-${item.organisation}`} className="relative">
            <span
              className="absolute -left-8 top-8 grid size-5 place-items-center rounded-full border-4 border-bg bg-white shadow sm:-left-12 sm:size-7"
              aria-hidden="true"
            >
              <span className={`size-2 rounded-full sm:size-2.5 ${dots[i % dots.length]}`} />
            </span>
            <div className="card rounded-3xl p-6 sm:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 font-semibold text-primary">{item.organisation}</p>
                </div>
                <span className="inline-flex w-fit shrink-0 rounded-full bg-surface-2 px-3 py-1 text-sm font-medium text-muted">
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
                    <li key={highlight} className="flex gap-3 text-[15px] leading-snug text-ink">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint-soft text-mint">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </SectionReveal>
  );
}
