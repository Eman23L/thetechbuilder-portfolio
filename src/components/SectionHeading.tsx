import ScrambleText from "@/components/ScrambleText";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: string;
  className?: string;
};

export default function SectionHeading({ index, label, title, intro, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 max-w-3xl sm:mb-14", className)}>
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
        <span className="text-accent">{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-accent to-transparent" />
        <ScrambleText text={label} />
      </p>
      <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[3.5rem]">
        {title}
      </h2>
      {intro ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p> : null}
    </div>
  );
}
