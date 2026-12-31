import { cn } from "@/lib/cn";

interface PendingBadgeProps {
  label?: string;
  className?: string;
}

export function PendingBadge({
  label = "Pending verification",
  className,
}: PendingBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-dashed border-rc-accent/60 bg-rc-accent/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-rc-accent",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-rc-accent"
      />
      <span>{label}</span>
    </span>
  );
}
