"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionReveal";
import { OfficialFieldPattern } from "@/components/ui/OfficialFieldPattern";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";

const JOIN_STEPS = [
  {
    step: "01",
    title: "Follow & explore",
    body: "Browse recent workshops and competitions on rcvitc.in/events and stay updated through @robotics_club_vitc on Instagram.",
    href: "https://www.instagram.com/robotics_club_vitc/",
    linkLabel: "Follow on Instagram",
    external: true,
  },
  {
    step: "02",
    title: "Start with a workshop",
    body: "Start with beginner-friendly sessions such as the RevUp Arduino series. Follow official club announcements for upcoming workshops and intakes.",
    href: "https://rcvitc.in/events",
    linkLabel: "See past workshops",
    external: false,
  },
  {
    step: "03",
    title: "Show your interest",
    body: "Reach out through the contact form below or email contact@rcvitc.in when you are ready to connect with the club team.",
    href: "#contact",
    linkLabel: "Send a message",
    external: false,
  },
  {
    step: "04",
    title: "Build with a team",
    body: "Pair up on robots, drones, software or event operations — moving from first circuits into real projects and competition arenas.",
    href: "https://rcvitc.in/team",
    linkLabel: "Explore divisions",
    external: false,
  },
];

export function HowToJoinSection() {
  const railRef = useRef<HTMLOListElement>(null);
  const inView = useInView(railRef, { once: true, amount: 0.25 });

  return (
    <section
      id="join"
      aria-labelledby="join-title"
      className="site-gutter relative isolate scroll-mt-20 overflow-x-clip py-20 sm:py-24 lg:py-28"
    >
      <OfficialFieldPattern variant="ambient-left" />
      <div className="mx-auto max-w-[80rem]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>05 · How to join</Eyebrow>
            <SectionHeading id="join-title" className="mt-3">
              From first circuit to competition bot
            </SectionHeading>
          </div>
          <p className="max-w-[34em] text-rc-muted">
            Follow our events and social channels, then reach out whenever you
            are ready to get involved.
          </p>
        </div>

        <ol
          ref={railRef}
          role="list"
          className="relative mt-12 grid gap-8 lg:mt-16 lg:grid-cols-4 lg:gap-6"
        >
          {/* #2 Animated SVG circuit signal trace on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[21px] right-6 left-6 hidden lg:block"
          >
            <svg
              viewBox="0 0 1000 6"
              preserveAspectRatio="none"
              className="h-1.5 w-full overflow-visible"
              fill="none"
            >
              {/* Base dashed blueprint track */}
              <path
                d="M0 3 H1000"
                stroke="#bfc7ce47"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
              {/* Animated signal path drawing left-to-right */}
              <motion.path
                d="M0 3 H1000"
                stroke="#619ac3"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: inView ? 1 : 0 }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </div>

          {JOIN_STEPS.map((item, idx) => (
            <li
              key={item.step}
              className="relative flex flex-col border-l border-rc-line pl-6 lg:border-l-0 lg:pl-0"
            >
              <Reveal delay={idx * 0.12} className="flex flex-1 flex-col">
                <div className="flex items-center gap-3">
                  <motion.span
                    initial={{ borderColor: "rgba(191,199,206,0.28)", color: "#bfc7ce" }}
                    animate={
                      inView
                        ? {
                            borderColor: "#619ac3",
                            color: "#619ac3",
                            boxShadow: "0 0 16px -4px rgba(97,154,195,0.55)",
                          }
                        : {}
                    }
                    transition={{
                      duration: 0.4,
                      delay: 0.15 + idx * 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative z-10 inline-flex size-11 items-center justify-center rounded-full border bg-rc-bg font-mono text-xs font-bold"
                  >
                    {item.step}
                  </motion.span>
                </div>

                <h3 className="mt-5 text-[1.25rem] font-extrabold leading-tight text-rc-ink [font-stretch:115%]">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[15.5px] leading-relaxed text-rc-text">
                  {item.body}
                </p>

                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="text-link mt-4 w-fit text-sm font-semibold"
                >
                  <span>{item.linkLabel}</span>
                  {item.href.startsWith("#") ? (
                    <ArrowDownRight className="size-4" aria-hidden="true" />
                  ) : (
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  )}
                </a>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-rc-line bg-rc-surface/60 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-semibold text-rc-ink">
            Ready to build with us?
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink href="#contact" variant="primary" size="sm">
              <span>Show your interest</span>
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href="https://www.instagram.com/robotics_club_vitc/"
              variant="secondary"
              size="sm"
              external
            >
              <span>Instagram</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
