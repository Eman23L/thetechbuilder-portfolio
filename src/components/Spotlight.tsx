"use client";

import type { ComponentPropsWithoutRef, ElementType, PointerEvent } from "react";
import { cn } from "@/lib/utils";

type SpotlightProps<T extends ElementType> = {
  as?: T;
} & ComponentPropsWithoutRef<T>;

/** Wraps content in an element whose glow and border follow the pointer. */
export default function Spotlight<T extends ElementType = "div">({ as, className, children, ...rest }: SpotlightProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  return (
    <Tag className={cn("spotlight", className)} onPointerMove={onPointerMove} {...rest}>
      {children}
    </Tag>
  );
}
