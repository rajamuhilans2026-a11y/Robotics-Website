"use client";

import { useRef, type ReactNode } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/cn";

interface ExpandingHeadingProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Editorial variable-font width expansion on scroll using Archivo's `wdth` axis.
 * Transitions subtly from `font-stretch: 100%` -> `118%` once visible.
 */
export function ExpandingHeading({
  id,
  children,
  className,
}: ExpandingHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <h2
      ref={ref}
      id={id}
      data-expanded={inView}
      className={cn(
        "type-section text-balance text-rc-ink transition-[font-stretch,opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        inView
          ? "opacity-100 translate-y-0 [font-stretch:118%]"
          : "opacity-80 translate-y-2 [font-stretch:100%]",
        className
      )}
    >
      {children}
    </h2>
  );
}
