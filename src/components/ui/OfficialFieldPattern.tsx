import { cn } from "@/lib/cn";

export type FieldPatternVariant =
  | "hero"
  | "ambient-right"
  | "ambient-left"
  | "footer";

interface OfficialFieldPatternProps {
  variant?: FieldPatternVariant;
  className?: string;
}

/**
 * Reusable decorative layer matching the official Robotics Club VIT Chennai
 * (.field-poster) steel-blue pixel-dot matrix pattern and radial spotlight
 * masks from rcvitc.in. Pure CSS, hidden from assistive technology, never
 * receives pointer input, and remains static under prefers-reduced-motion.
 */
export function OfficialFieldPattern({
  variant = "ambient-right",
  className,
}: OfficialFieldPatternProps) {
  if (variant === "footer") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "field-poster field-footer-mask pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-50",
          className
        )}
      />
    );
  }

  if (variant === "hero") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "field-host-fade pointer-events-none absolute inset-0 -z-10 overflow-hidden",
          className
        )}
      >
        <div className="field-poster field-hero-mask field-hero-pulse absolute -inset-6 mix-blend-lighten will-change-transform" />
        <div className="field-scanline-layer absolute inset-0 hidden sm:block" />
        <div className="field-spotlight-scrim absolute inset-0" />
      </div>
    );
  }

  if (variant === "ambient-left") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
          className
        )}
      >
        <div className="field-poster field-ambient-left-mask absolute inset-0 opacity-20 mix-blend-lighten sm:opacity-35" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className
      )}
    >
      <div className="field-poster field-ambient-right-mask absolute inset-0 opacity-20 mix-blend-lighten sm:opacity-35" />
    </div>
  );
}
