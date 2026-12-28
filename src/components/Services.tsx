import { Bot, ChartNoAxesCombined, Cloud, LayoutDashboard, Sparkles, Workflow } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import SectionReveal from "@/components/SectionReveal";
import Spotlight from "@/components/Spotlight";
import { portfolio } from "@/data/portfolio";

const icons = {
  layout: LayoutDashboard,
  bot: Bot,
  chart: ChartNoAxesCombined,
  workflow: Workflow,
  cloud: Cloud,
  sparkles: Sparkles,
};

export default function Services() {
  return (
    <SectionReveal id="services" className="section-shell py-16 sm:py-20">
      <SectionHeading
        index="02"
        label="What I do"
        title={
          <>
            Where engineering <span className="text-gradient">meets operations.</span>
          </>
        }
        intro="Six areas I work across, from the interface people click on to the automation and data running behind it."
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.focusAreas.map((area, i) => {
          const Icon = icons[area.icon as keyof typeof icons] ?? Sparkles;
          return (
            <Spotlight
              key={area.title}
              as="article"
              className="group flex flex-col rounded-2xl border border-line bg-surface p-7 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <span className="relative grid size-12 place-items-center rounded-xl border border-line-strong bg-surface-2 text-accent transition group-hover:border-accent/60 group-hover:shadow-[0_0_30px_-6px_rgba(196,255,58,0.6)]">
                  <Icon className="size-5" />
                </span>
                <span className="font-mono text-xs text-muted">/0{i + 1}</span>
              </div>
              <h3 className="mt-8 font-display text-xl font-semibold text-ink">{area.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{area.description}</p>
            </Spotlight>
          );
        })}
      </div>
    </SectionReveal>
  );
}
