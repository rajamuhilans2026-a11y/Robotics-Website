import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardVariant = "surface" | "member";

interface CardProps {
  id?: string;
  as?: "article" | "div" | "section";
  variant?: CardVariant;
  open?: boolean;
  angle?: string;
  ariaLabelledBy?: string;
  className?: string;
  children: ReactNode;
}

export function Card({
  id,
  as = "article",
  variant = "surface",
  open,
  angle,
  ariaLabelledBy,
  className,
  children,
}: CardProps) {
  const Component = as;
  const style = angle
    ? ({ "--card-angle": angle } as CSSProperties)
    : undefined;

  return (
    <Component
      id={id}
      aria-labelledby={ariaLabelledBy}
      data-open={open}
      style={style}
      className={cn(
        variant === "member"
          ? "member-card"
          : "rounded-2xl border border-[#bfc7ce29] bg-rc-surface transition-colors hover:border-[#bfc7ce47]",
        className
      )}
    >
      {children}
    </Component>
  );
}
