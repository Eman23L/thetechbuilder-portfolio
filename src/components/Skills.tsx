import { Boxes, BrainCircuit, Cloud, Code2, Database, LayoutTemplate } from "lucide-react";
import Spotlight from "@/components/Spotlight";
import SectionHeading from "@/components/SectionHeading";
import SectionReveal from "@/components/SectionReveal";
import { portfolio } from "@/data/portfolio";

const groupStyles = [
  { icon: Code2, tile: "bg-primary-soft text-primary" },
  { icon: LayoutTemplate, tile: "bg-warm-soft text-warm" },
  { icon: Database, tile: "bg-mint-soft text-mint" },
  { icon: Cloud, tile: "bg-violet-soft text-violet" },
  { icon: BrainCircuit, tile: "bg-warm-soft text-warm" },
  { icon: Boxes, tile: "bg-primary-soft text-primary" },
];

export default function Skills() {
  return (
    <SectionReveal id="skills" className="section-shell py-14 sm:py-20">
      <SectionHeading
        label="Toolkit"
        title={
          <>
            The tools I <span className="text-gradient">build with.</span>
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.skillGroups.map((group, i) => {
          const style = groupStyles[i % groupStyles.length];
          return (
            <Spotlight key={group.label} className="card card-hover spotlight rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <span className={`grid size-10 place-items-center rounded-xl ${style.tile}`}>
                  <style.icon className="size-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-ink">{group.label}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li key={skill} className="rounded-full bg-surface-2 px-3 py-1.5 text-[14px] font-medium text-ink">
                    {skill}
                  </li>
                ))}
              </ul>
            </Spotlight>
          );
        })}
      </div>
    </SectionReveal>
  );
}
