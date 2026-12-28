import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  label: string;
  title: React.ReactNode;
  intro?: string;
  className?: string;
  center?: boolean;
};

export default function SectionHeading({ label, title, intro, className, center }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 max-w-2xl", center && "mx-auto text-center", className)}>
      <p className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1.5 text-sm font-semibold text-primary">
        <span className="size-1.5 rounded-full bg-primary" />
        {label}
      </p>
      <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] text-ink sm:text-5xl">{title}</h2>
      {intro ? <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p> : null}
    </div>
  );
}
