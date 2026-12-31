import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ScrambleHeading } from "@/components/ui/ScrambleHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow, LeadText } from "@/components/ui/Typography";
import { VisionBrackets } from "@/components/ui/VisionBrackets";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { SectionJumpRail } from "./SectionJumpRail";
import { HeroParallaxField } from "./HeroParallaxField";

const HERO_SIGNALS = [
  { value: "175+", label: "Members" },
  { value: "75+", label: "Projects completed" },
  { value: "15+", label: "In progress" },
];

export function AboutHero() {
  return (
    <section
      id="top"
      aria-labelledby="about-title"
      className="relative isolate overflow-x-clip pt-28 sm:pt-32"
    >
      <HeroParallaxField />

      <div className="site-gutter">
        <div className="mx-auto grid max-w-[80rem] gap-10 pb-14 lg:grid-cols-12 lg:items-end lg:gap-16 lg:pb-16">
          <div className="min-w-0 lg:col-span-6">
            <Eyebrow className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="telemetry-led size-2 shrink-0 rounded-full bg-rc-accent"
              />
              <span>VIT Chennai · Student-driven</span>
            </Eyebrow>
            <ScrambleHeading
              id="about-title"
              text="About the club"
              className="type-display mt-4 max-w-[14ch] scroll-mt-28 text-balance text-rc-ink"
            />
            <LeadText className="mt-6 max-w-[34em]">
              The Robotics Club at VIT Chennai is a dynamic student-driven
              community dedicated to innovation, learning, and collaboration in
              robotics and automation. The club provides a platform for students
              to explore cutting-edge technologies such as artificial
              intelligence, machine learning, and embedded systems.
            </LeadText>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <MagneticWrap className="sm:w-auto">
                <ButtonLink href="#join" variant="primary" className="w-full sm:w-auto">
                  <span>How to join</span>
                  <ArrowDownRight className="size-4" aria-hidden="true" />
                </ButtonLink>
              </MagneticWrap>
              <MagneticWrap className="sm:w-auto">
                <ButtonLink
                  href="https://rcvitc.in/team"
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  <span>Meet the team</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </ButtonLink>
              </MagneticWrap>
            </div>

            <div className="mt-10 border-t border-rc-line/60 pt-5">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-rc-muted">
                At a glance
              </p>
              <dl className="flex flex-wrap gap-x-8 gap-y-4">
                {HERO_SIGNALS.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs text-rc-muted">{item.label}</dt>
                    <dd className="mt-0.5 font-mono text-xl font-bold text-rc-ink">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="grid min-w-0 gap-4 lg:col-span-6">
            <figure>
              <div className="group relative aspect-[16/9] overflow-hidden rounded-[10px] border border-[#bfc7ce29] bg-rc-surface">
                <Image
                  src="https://ik.imagekit.io/Rifan/robotics-club/about/genesis-1.jpg?tr=w-1200,q-82"
                  alt="An underwater ROV built by club members"
                  fill
                  priority
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <VisionBrackets />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-rc-bg/75 to-transparent"
                />
                <span className="absolute right-3 bottom-3 z-20 rounded-full border border-rc-line/50 bg-rc-bg/80 px-2.5 py-0.5 font-mono text-[11px] text-rc-accent backdrop-blur-sm transition-colors duration-300 group-hover:border-rc-accent/70 group-hover:text-rc-ink">
                  FIG. 01
                </span>
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-4 font-mono text-xs text-rc-muted">
                <span>Underwater ROV built by club members</span>
              </figcaption>
            </figure>

            <div className="hidden grid-cols-2 gap-4 sm:grid">
              <div className="group relative aspect-[16/9] overflow-hidden rounded-[10px] border border-[#bfc7ce29] bg-rc-surface">
                <Image
                  src="https://ik.imagekit.io/rcvitc/rcweb/home/photos/arena-team.webp?tr=w-640,q-80"
                  alt="Robotics Club members together at a competition arena"
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="group relative aspect-[16/9] overflow-hidden rounded-[10px] border border-[#bfc7ce29] bg-rc-surface">
                <Image
                  src="https://ik.imagekit.io/rcvitc/rcweb/home/photos/project-drones.webp?tr=w-640,q-80"
                  alt="Drones assembled and tested by club members"
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </div>
        </div>

        <SectionJumpRail />
      </div>
    </section>
  );
}
