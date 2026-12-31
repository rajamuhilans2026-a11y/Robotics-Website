import Image from "next/image";
import { ImageReveal, Reveal } from "@/components/ui/MotionReveal";
import { VisionBrackets } from "@/components/ui/VisionBrackets";
import {
  Eyebrow,
  LeadText,
  SectionHeading,
  SubHeading,
} from "@/components/ui/Typography";

const CLUB_AIMS = [
  "Run hands-on workshops in mechanics, electronics and programming.",
  "Build robots for inter-college competitions.",
  "Bring in people from industry to teach and mentor.",
  "Help members build a portfolio of real projects.",
  "Take on projects that are safe, accessible and useful to people.",
];

const LAB_REEL = [
  {
    src: "https://ik.imagekit.io/rcvitc/rcweb/home/photos/workshop-wiring.webp?tr=w-800,q-80",
    alt: "Students wiring circuits during a hands-on club workshop",
    caption: "Hands-on wiring & Arduino sessions",
    fig: "FIG. 03",
  },
  {
    src: "https://ik.imagekit.io/rcvitc/rcweb/home/photos/project-lidar.webp?tr=w-800,q-80",
    alt: "LiDAR sensor module mounted on a student-built robot",
    caption: "Sensing & autonomous navigation rigs",
    fig: "FIG. 04",
  },
  {
    src: "https://ik.imagekit.io/rcvitc/rcweb/home/photos/project-chassis.webp?tr=w-800,q-80",
    alt: "Custom robot chassis under assembly in the club",
    caption: "Chassis fabrication & hardware testing",
    fig: "FIG. 05",
  },
];

export function OurStorySection() {
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="site-gutter scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[80rem]">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="lg:col-span-6">
            <Eyebrow>01 · Our story</Eyebrow>
            <SectionHeading id="story-title" className="mt-3">
              How we work
            </SectionHeading>
            <LeadText className="mt-6">
              We are a student-run club at VIT Chennai that learns robotics by
              building it. Through hands-on projects, workshops, and
              competitions, members enhance their technical skills and teamwork
              abilities.
            </LeadText>
            <LeadText className="mt-4">
              The club also fosters creativity by encouraging students to
              develop unique robotic solutions for real-world challenges —
              picking up embedded systems, automation, AI and machine learning
              along the way.
            </LeadText>

          </Reveal>

          <figure className="lg:col-span-5 lg:col-start-8">
            <ImageReveal className="group relative aspect-[4/3] rounded-[10px] border border-[#bfc7ce29] bg-rc-surface">
              <Image
                src="https://ik.imagekit.io/Rifan/robotics-club/about/genesis-2.jpg?tr=w-1080,q-82"
                alt="An Arduino car with an ultrasonic distance sensor"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <VisionBrackets />
            </ImageReveal>
            <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-xs text-rc-muted">
              <span>Arduino car with ultrasonic distance sensor</span>
              <span className="shrink-0 text-rc-accent">FIG. 02</span>
            </figcaption>
          </figure>
        </div>

        {/* Real rcvitc.in photography reel */}
        <div className="mt-16 grid gap-5 sm:grid-cols-3 lg:mt-20">
          {LAB_REEL.map((photo, idx) => (
            <figure key={photo.fig} className="group">
              <ImageReveal
                delay={idx * 0.08}
                className="relative aspect-[4/3] rounded-[10px] border border-[#bfc7ce29] bg-rc-surface"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 640px) 30vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <VisionBrackets />
              </ImageReveal>
              <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 font-mono text-xs text-rc-muted">
                <span>{photo.caption}</span>
                <span className="shrink-0 text-rc-accent">{photo.fig}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Numbered editorial aims list (breaks up card repetition) */}
        <div className="mt-20 lg:mt-24">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <SubHeading>What we aim to do</SubHeading>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-rc-muted">
              05 core objectives
            </p>
          </div>

          <ol role="list" className="mt-6 border-b border-rc-line">
            {CLUB_AIMS.map((aim, idx) => (
              <li
                key={aim}
                className="group relative grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-4 overflow-hidden border-t border-rc-line px-2 py-5 transition-colors hover:bg-rc-surface sm:grid-cols-[4rem_minmax(0,1fr)] sm:px-4 sm:py-6"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 bg-rc-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                />
                <span className="font-mono text-sm font-semibold text-rc-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transition-none">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-lg text-rc-text transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:text-rc-ink motion-reduce:transition-none">
                  {aim}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
