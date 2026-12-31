import { ArrowUpRight } from "lucide-react";
import { CopyButton } from "@/components/ui/CopyButton";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";

const CHANNELS = [
  {
    label: "Email",
    value: "contact@rcvitc.in",
    href: "mailto:contact@rcvitc.in",
    external: false,
    copyable: true,
  },
  {
    label: "Instagram",
    value: "@robotics_club_vitc",
    href: "https://www.instagram.com/robotics_club_vitc/",
    external: true,
    copyable: false,
  },
  {
    label: "LinkedIn",
    value: "Robotics Club, VIT Chennai",
    href: "https://in.linkedin.com/company/robotics-club-vitc",
    external: true,
    copyable: false,
  },
];

export function ContactStrip() {
  return (
    <div id="contact-info" className="scroll-mt-20">
      <Eyebrow>07 · Contact information</Eyebrow>
      <SectionHeading className="mt-3">Get in touch</SectionHeading>

      <ul role="list" className="mt-8 border-b border-rc-line">
        {CHANNELS.map((ch) => (
          <li
            key={ch.label}
            className="flex flex-col gap-3 border-t border-rc-line py-5 sm:flex-row sm:items-center sm:justify-between sm:py-6"
          >
            <div className="grid gap-1 sm:grid-cols-[8rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-rc-muted">
                {ch.label}
              </span>
              <a
                href={ch.href}
                target={ch.external ? "_blank" : undefined}
                rel={ch.external ? "noopener noreferrer" : undefined}
                className="group inline-flex min-h-11 items-center gap-2 text-[clamp(1.1rem,2vw,1.5rem)] font-bold break-words text-rc-ink transition-colors hover:text-rc-accent"
              >
                <span>{ch.value}</span>
                {ch.external && (
                  <ArrowUpRight
                    className="size-4 shrink-0 text-rc-muted transition-colors group-hover:text-rc-accent"
                    aria-hidden="true"
                  />
                )}
                {ch.external && (
                  <span className="sr-only"> (opens in a new tab)</span>
                )}
              </a>
            </div>

            {ch.copyable && (
              <CopyButton value={ch.value} label="Copy email" className="w-fit" />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
