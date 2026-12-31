"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface GlowCardProps {
  id?: string;
  as?: "article" | "div" | "section";
  variant?: "surface" | "member";
  open?: boolean;
  angle?: string;
  ariaLabelledBy?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Interactive card surface with a subtle machined-edge `#619AC3` cursor glow.
 * Updates CSS variables directly on the DOM node (zero React re-renders) and
 * activates only on fine mouse pointers.
 */
export function GlowCard({
  id,
  as = "article",
  variant = "surface",
  open,
  angle,
  ariaLabelledBy,
  className,
  children,
}: GlowCardProps) {
  const ref = useRef<HTMLElement>(null);
  const Component = as;

  const style = angle
    ? ({ "--card-angle": angle } as CSSProperties)
    : undefined;

  function handlePointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
    el.style.setProperty("--glow-o", "1");
  }

  function handlePointerLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--glow-o", "0");
  }

  return (
    <Component
      ref={ref as never}
      id={id}
      aria-labelledby={ariaLabelledBy}
      data-open={open}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "glow-card relative overflow-hidden",
        variant === "member"
          ? "member-card"
          : "rounded-2xl border border-[#bfc7ce29] bg-rc-surface transition-colors hover:border-[#bfc7ce47]",
        className
      )}
    >
      {/* Subtle machined-edge radial highlight overlay */}
      <span
        aria-hidden="true"
        className="glow-card-border pointer-events-none absolute inset-0 rounded-[inherit]"
      />
      <span
        aria-hidden="true"
        className="glow-card-surface pointer-events-none absolute inset-0 rounded-[inherit]"
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </Component>
  );
}
