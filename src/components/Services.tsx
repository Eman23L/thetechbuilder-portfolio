import { Bot, ChartNoAxesCombined, Cloud, LayoutDashboard, Sparkles, Workflow } from "lucide-react";
import Spotlight from "@/components/Spotlight";
import SectionHeading from "@/components/SectionHeading";
import SectionReveal from "@/components/SectionReveal";
import { portfolio } from "@/data/portfolio";

const icons = {
  layout: LayoutDashboard,
  bot: Bot,
  chart: ChartNoAxesCombined,
  workflow: Workflow,
  cloud: Cloud,
  sparkles: Sparkles,
};

const tiles = [
  "bg-primary-soft text-primary",
  "bg-warm-soft text-warm",
  "bg-mint-soft text-mint",
  "bg-violet-soft text-violet",
  "bg-warm-soft text-warm",
  "bg-primary-soft text-primary",
];

export default function Services() {
  return (
    <SectionReveal id="services" className="section-shell py-14 sm:py-20">
      <SectionHeading
        label="What I do"
        title={
          <>
            Where engineering <span className="text-gradient">meets real work.</span>
          </>
        }
        intro="From the screens people click on to the automation and data running quietly behind them."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.focusAreas.map((area, i) => {
          const Icon = icons[area.icon as keyof typeof icons] ?? Sparkles;
          return (
            <Spotlight as="article" key={area.title} className="card card-hover spotlight group rounded-3xl p-7">
              <span
                className={`grid size-14 place-items-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 ${tiles[i % tiles.length]}`}
              >
                <Icon className="size-6" />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-ink">{area.title}</h3>
              <p className="mt-2.5 text-[15.5px] leading-relaxed text-muted">{area.description}</p>
            </Spotlight>
          );
        })}
      </div>
    </SectionReveal>
  );
}
