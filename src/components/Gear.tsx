import { cn } from "@/lib/utils";

/** Builds an SVG path for a gear with `teeth` teeth and a centre hole. */
function gearPath(teeth: number, module = 4) {
  const pitch = (teeth * module) / 2;
  const outer = pitch + module;
  const root = pitch - module * 1.2;
  const hole = Math.max(root * 0.38, 6);
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const at = (f: number, r: number) =>
      `${(Math.cos(a + f * step) * r).toFixed(2)},${(Math.sin(a + f * step) * r).toFixed(2)}`;
    pts.push(at(0, root), at(0.18, outer), at(0.48, outer), at(0.66, root));
  }
  const ring = `M ${hole},0 A ${hole},${hole} 0 1,0 ${-hole},0 A ${hole},${hole} 0 1,0 ${hole},0 Z`;
  return { d: `M ${pts.join(" L ")} Z ${ring}`, outer };
}

type GearProps = {
  teeth: number;
  className?: string;
  /** Tailwind animation class, e.g. animate-gear */
  spin?: string;
  /** Extra rotation so neighbouring gears mesh */
  offset?: number;
};

/** A single gear drawn in SVG. Colour comes from `currentColor`. */
export default function Gear({ teeth, className, spin, offset = 0 }: GearProps) {
  const { d, outer } = gearPath(teeth);
  const size = outer * 2;
  return (
    <svg
      viewBox={`${-outer} ${-outer} ${size} ${size}`}
      width={size}
      height={size}
      className={cn("overflow-visible", className)}
      aria-hidden="true"
    >
      <g transform={`rotate(${offset})`}>
        <g className={cn("origin-center [transform-box:fill-box]", spin)}>
          <path d={d} fill="currentColor" fillRule="evenodd" />
        </g>
      </g>
    </svg>
  );
}

type ClusterGear = { teeth: number; x: number; y: number; color: string; spin: string; offset?: number };

/**
 * Three meshing gears in one SVG (module 4, so centre distance = sum of pitch radii).
 * Big blue gear drives a warm orange gear and a small green gear.
 */
export function GearCluster({ className }: { className?: string }) {
  const gears: ClusterGear[] = [
    { teeth: 20, x: 0, y: 0, color: "var(--primary)", spin: "animate-gear" },
    // 40 + 24 = 64 away, up and to the right
    { teeth: 12, x: 64 * Math.cos(-0.6), y: 64 * Math.sin(-0.6), color: "var(--warm)", spin: "animate-gear-reverse", offset: 9 },
    // 40 + 16 = 56 away, down and to the left
    { teeth: 8, x: 56 * Math.cos(2.2), y: 56 * Math.sin(2.2), color: "var(--mint)", spin: "animate-[spin-reverse_9.6s_linear_infinite]", offset: 4 },
  ];
  return (
    <svg viewBox="-80 -100 200 190" className={cn("overflow-visible", className)} aria-hidden="true">
      {gears.map((g) => (
        <g key={g.teeth} transform={`translate(${g.x.toFixed(2)} ${g.y.toFixed(2)}) rotate(${g.offset ?? 0})`}>
          <g className={cn("origin-center [transform-box:fill-box]", g.spin)}>
            <path d={gearPath(g.teeth).d} fill={g.color} fillRule="evenodd" />
          </g>
        </g>
      ))}
    </svg>
  );
}
