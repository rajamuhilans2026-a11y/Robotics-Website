import { ArrowUpRight, MapPin } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import {
  Eyebrow,
  InlineTextLink,
  LeadText,
  SectionHeading,
} from "@/components/ui/Typography";

export function FindUsCard() {
  return (
    <GlowCard
      id="find-us"
      ariaLabelledBy="find-title"
      className="flex scroll-mt-20 flex-col p-7 sm:p-9"
    >
      <Eyebrow>08 · Location</Eyebrow>
      <SectionHeading id="find-title" className="mt-3">
        Find us
      </SectionHeading>

      <LeadText className="mt-4 max-w-[34em]">
        We’re at VIT Chennai. Email us at{" "}
        <a
          href="mailto:contact@rcvitc.in"
          className="underline decoration-rc-accent decoration-2 underline-offset-[6px] hover:decoration-rc-ink"
        >
          contact@rcvitc.in
        </a>{" "}
        or message us on{" "}
        <a
          href="https://www.instagram.com/robotics_club_vitc/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-rc-accent decoration-2 underline-offset-[6px] hover:decoration-rc-ink"
        >
          Instagram<span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </LeadText>

      <div className="mt-7 space-y-4 border-t border-rc-line/70 pt-6">
        <div className="flex items-start gap-3">
          <MapPin
            className="mt-1 size-5 shrink-0 text-rc-accent"
            aria-hidden="true"
          />
          <div className="space-y-1.5">
            <p className="font-semibold text-rc-ink">VIT Chennai Campus</p>
            <p className="text-sm text-rc-muted">Chennai, Tamil Nadu, India</p>
          </div>
        </div>
      </div>

      <div className="mt-auto pt-7">
        <InlineTextLink
          href="https://maps.google.com/?q=VIT+Chennai"
          external
        >
          <span>Open in Google Maps</span>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </InlineTextLink>
      </div>
    </GlowCard>
  );
}
