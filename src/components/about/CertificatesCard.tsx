"use client";

import { useState } from "react";
import { ArrowUpRight, Award, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { GlowCard } from "@/components/ui/GlowCard";
import { CopyButton } from "@/components/ui/CopyButton";
import {
  Eyebrow,
  InlineTextLink,
  LeadText,
  SectionHeading,
} from "@/components/ui/Typography";

const inputClass =
  "mt-1.5 block min-h-11 w-full rounded-md border border-rc-line bg-rc-bg px-3.5 text-sm text-rc-ink placeholder:text-rc-muted/70 focus-visible:border-rc-accent";

export function CertificatesCard() {
  const [name, setName] = useState("");
  const [eventName, setEventName] = useState("");
  const [teamEmail, setTeamEmail] = useState("");

  const hasName = name.trim().length > 0;
  const hasEvent = eventName.trim().length > 0;
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(teamEmail.trim());
  const isReady = hasName && hasEvent && hasEmail;

  const cleanName = name.trim() || "[Your full name]";
  const cleanEvent = eventName.trim() || "[Event name]";
  const cleanEmail = teamEmail.trim() || "[Registered team email]";

  const subject = `Certificate request — ${cleanEvent}`;
  const bodyText = `Hello Robotics Club team,\n\nI would like to verify or request a copy of my event certificate.\n\nName: ${cleanName}\nEvent: ${cleanEvent}\nTeam's registered email: ${cleanEmail}\n\nThank you!`;
  const mailtoHref = `mailto:contact@rcvitc.in?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyText)}`;

  return (
    <GlowCard
      id="certificates"
      ariaLabelledBy="certificates-title"
      className="flex scroll-mt-20 flex-col p-7 sm:p-9"
    >
      <Eyebrow>09 · Verification</Eyebrow>
      <SectionHeading id="certificates-title" className="mt-3">
        Certificates
      </SectionHeading>

      <LeadText className="mt-4 max-w-[34em]">
        To verify a certificate from one of our events, or to get a copy of
        yours, email{" "}
        <a
          href="mailto:contact@rcvitc.in?subject=Certificate%20request"
          className="underline decoration-rc-accent decoration-2 underline-offset-[6px] hover:decoration-rc-ink"
        >
          contact@rcvitc.in
        </a>{" "}
        with your name, the event, and your team’s registered email address.
      </LeadText>

      {/* Interactive Live Certificate Request Slip */}
      <div className="mt-7 grid gap-5 border-t border-rc-line/70 pt-6 sm:grid-cols-2">
        <div className="space-y-3">
          <div>
            <label
              htmlFor="cert-name"
              className="block text-xs font-medium text-rc-muted"
            >
              Your name
            </label>
            <input
              id="cert-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="cert-event"
              className="block text-xs font-medium text-rc-muted"
            >
              Event name
            </label>
            <input
              id="cert-event"
              type="text"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              placeholder="e.g., RevUp Level 2"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="cert-email"
              className="block text-xs font-medium text-rc-muted"
            >
              Team’s registered email
            </label>
            <input
              id="cert-email"
              type="email"
              value={teamEmail}
              onChange={(e) => setTeamEmail(e.target.value)}
              placeholder="team@example.com"
              className={inputClass}
            />
          </div>
        </div>

        {/* Live monochrome preview ticket */}
        <div className="flex flex-col justify-between rounded-xl border border-dashed border-rc-line bg-rc-bg/85 p-4 font-mono text-xs">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-rc-line/60 pb-2.5">
              <span className="inline-flex items-center gap-1.5 text-rc-muted">
                <Award className="size-3.5 text-rc-accent" aria-hidden="true" />
                <span>REQUEST SLIP</span>
              </span>
              {isReady && (
                <span className="inline-flex items-center gap-1 rounded-full border border-rc-accent bg-rc-accent/15 px-2 py-0.5 text-[10px] tracking-wider text-rc-accent">
                  <CheckCircle2 className="size-3" aria-hidden="true" />
                  <span>READY</span>
                </span>
              )}
            </div>

            <dl className="mt-3 space-y-2.5 text-[11.5px]">
              <div>
                <dt className="text-rc-muted">TO</dt>
                <dd className="text-rc-ink">contact@rcvitc.in</dd>
              </div>
              <div>
                <dt className="text-rc-muted">PARTICIPANT</dt>
                <dd
                  className={
                    hasName ? "text-rc-ink break-words" : "text-rc-muted/60"
                  }
                >
                  {cleanName}
                </dd>
              </div>
              <div>
                <dt className="text-rc-muted">EVENT</dt>
                <dd
                  className={
                    hasEvent ? "text-rc-ink break-words" : "text-rc-muted/60"
                  }
                >
                  {cleanEvent}
                </dd>
              </div>
              <div>
                <dt className="text-rc-muted">REGISTERED EMAIL</dt>
                <dd
                  className={
                    hasEmail ? "text-rc-ink break-all" : "text-rc-muted/60"
                  }
                >
                  {cleanEmail}
                </dd>
              </div>
            </dl>
          </div>

          <p className="mt-3 border-t border-rc-line/60 pt-2 text-[10px] text-rc-muted">
            {isReady
              ? "All fields complete — open the prepared email below."
              : "Fill all 3 fields to prepare the email."}
          </p>
        </div>
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
        <ButtonLink href={mailtoHref} variant="primary" size="sm">
          <span>Open prepared email</span>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </ButtonLink>
        <CopyButton
          value={`To: contact@rcvitc.in\nSubject: ${subject}\n\n${bodyText}`}
          label="Copy template"
        />
        <InlineTextLink
          href="mailto:contact@rcvitc.in?subject=Certificate%20request"
          className="text-sm sm:ml-auto"
        >
          <span>Quick email</span>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </InlineTextLink>
      </div>
    </GlowCard>
  );
}
