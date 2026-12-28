import { Code2, FolderKanban, Globe, Hourglass } from "lucide-react";
import Counter from "@/components/Counter";
import Spotlight from "@/components/Spotlight";
import SectionHeading from "@/components/SectionHeading";
import SectionReveal from "@/components/SectionReveal";
import { portfolio } from "@/data/portfolio";

const statStyles = [
  { icon: Hourglass, tile: "bg-primary-soft text-primary" },
  { icon: FolderKanban, tile: "bg-warm-soft text-warm" },
  { icon: Code2, tile: "bg-violet-soft text-violet" },
  { icon: Globe, tile: "bg-mint-soft text-mint" },
];

export default function About() {
  return (
    <SectionReveal id="about" className="section-shell py-14 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <SectionHeading
          label="About me"
          className="mb-0"
          title={
            <>
              Engineering background, <span className="text-gradient">product mindset.</span>
            </>
          }
        />
        <div className="lg:pt-12">
          <p className="text-xl font-medium leading-relaxed text-ink">{portfolio.summary}</p>
          <div className="mt-5 grid gap-4 text-[17px] leading-relaxed text-muted">
            {portfolio.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {portfolio.stats.map((stat, i) => {
          const style = statStyles[i % statStyles.length];
          return (
            <Spotlight key={stat.label} className="card card-hover spotlight rounded-3xl p-6">
              <span className={`grid size-11 place-items-center rounded-2xl ${style.tile}`}>
                <style.icon className="size-5" />
              </span>
              <dd className="mt-5 font-display text-4xl font-extrabold text-ink sm:text-5xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
              <dt className="mt-1 text-[15px] text-muted">{stat.label}</dt>
            </Spotlight>
          );
        })}
      </dl>
    </SectionReveal>
  );
}
