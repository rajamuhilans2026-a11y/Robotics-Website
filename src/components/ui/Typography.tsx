import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ExpandingHeading } from "./ExpandingHeading";

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-mono text-xs uppercase tracking-[0.18em] text-rc-accent",
        className
      )}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <ExpandingHeading id={id} className={className}>
      {children}
    </ExpandingHeading>
  );
}

export function SubHeading({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <h3
      id={id}
      className={cn(
        "text-[1.375rem] font-extrabold leading-tight text-rc-ink [font-stretch:118%]",
        className
      )}
    >
      {children}
    </h3>
  );
}

export function LeadText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("max-w-[36em] text-lg text-rc-text", className)}>
      {children}
    </p>
  );
}

export function InlineTextLink({
  href,
  external = false,
  className,
  children,
}: {
  href: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn("text-link font-semibold", className)}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
