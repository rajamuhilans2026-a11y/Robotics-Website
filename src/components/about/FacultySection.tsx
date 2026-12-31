"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { BlueprintCrosshairs } from "@/components/ui/BlueprintCrosshairs";

const FACULTY_LINKS = [
  {
    label: "VIT profile",
    href: "https://directorycc.vit.ac.in/faculty/50444-dr-arockia-selvakumar",
  },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=viGND0MAAAAJ&hl=en",
  },
  {
    label: "ORCID",
    href: "https://orcid.org/0000-0002-7810-6994",
  },
  {
    label: "Scopus",
    href: "https://www.scopus.com/authid/detail.uri?authorId=56962707900",
  },
];

const FACULTY_METRICS = [
  { label: "h-index (Scopus)", value: "10" },
  { label: "i10-index", value: "21" },
  { label: "Patent granted", value: "1" },
];

export function FacultySection() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [quoteExpanded, setQuoteExpanded] = useState(false);

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const el = wrapRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const rotateY = (x - 0.5) * 14;
    const rotateX = (0.5 - y) * 14;

    el.style.setProperty("--pointer-x", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--pointer-y", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--pointer-from-left", x.toFixed(3));
    el.style.setProperty("--pointer-from-top", y.toFixed(3));
    el.style.setProperty("--rotate-x", `${rotateX.toFixed(2)}deg`);
    el.style.setProperty("--rotate-y", `${rotateY.toFixed(2)}deg`);
    el.style.setProperty("--card-opacity", "1");
  }

  function handlePointerLeave() {
    const el = wrapRef.current;
    if (!el) return;
    el.style.setProperty("--pointer-x", "50%");
    el.style.setProperty("--pointer-y", "50%");
    el.style.setProperty("--pointer-from-left", "0.5");
    el.style.setProperty("--pointer-from-top", "0.5");
    el.style.setProperty("--rotate-x", "0deg");
    el.style.setProperty("--rotate-y", "0deg");
    el.style.setProperty("--card-opacity", "0");
  }

  return (
    <section
      id="faculty"
      aria-labelledby="faculty-title"
      className="site-gutter relative scroll-mt-20 border-t border-rc-line py-20 sm:py-24 lg:py-28"
    >
      <BlueprintCrosshairs />
      <div className="mx-auto max-w-[80rem]">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-rc-accent">
          06 · Leadership & guidance
        </p>
        <h2
          id="faculty-title"
          className="type-section mt-3 text-balance text-rc-ink"
        >
          Faculty coordinator
        </h2>

        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-start lg:mt-12 lg:gap-16">
          {/* Preserved 3D tilt portrait card matching rcvitc.in */}
          <div className="mx-auto w-fit max-w-full shrink-0 md:mx-0">
            <div
              ref={wrapRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="relative"
              style={
                {
                  perspective: "500px",
                  "--pointer-x": "50%",
                  "--pointer-y": "50%",
                  "--pointer-from-left": "0.5",
                  "--pointer-from-top": "0.5",
                  "--rotate-x": "0deg",
                  "--rotate-y": "0deg",
                  "--card-opacity": "0",
                } as React.CSSProperties
              }
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-200 ease-out"
                style={{
                  background:
                    "radial-gradient(circle at var(--pointer-x) var(--pointer-y), rgba(97, 154, 195, 0.5) 0%, transparent 52%)",
                  filter: "blur(46px)",
                  opacity: "calc(0.75 * var(--card-opacity))",
                }}
              />

              <div
                className="relative z-10 grid overflow-hidden border border-[#bfc7ce29]"
                style={{
                  height: "75svh",
                  maxHeight: "min(390px, calc((100vw - 2.5rem) / 0.718))",
                  aspectRatio: "0.718",
                  borderRadius: "30px",
                  background:
                    "linear-gradient(145deg, rgba(74, 141, 183, 0.35), rgba(13, 13, 13, 0.92))",
                  boxShadow: "0 20px 44px -20px #0d0d0dcc",
                  transform:
                    "translateZ(0) rotateX(var(--rotate-x)) rotateY(var(--rotate-y))",
                  transition: "transform 180ms ease-out",
                }}
              >
                <div
                  aria-hidden="true"
                  className="pc-holo-layer pointer-events-none absolute inset-0 opacity-35 mix-blend-color-dodge"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, #4A8DB7 5%, #619AC3 12%, #BFC7CE 20%, #4A8DB7 32%), repeating-linear-gradient(-45deg, #0D0D0D 0%, #BFC7CE 4%, #619AC3 5%, #0D0D0D 12%)",
                    backgroundSize: "cover, cover",
                  }}
                />
                <Image
                  src="https://ik.imagekit.io/rcvitc/rcweb/team/faculty.webp?tr=w-508,h-708"
                  alt="Dr. Arockia Selvakumar Arockia Doss, Faculty Coordinator"
                  width={254}
                  height={354}
                  sizes="(min-width: 768px) 280px, 72vw"
                  className="relative z-10 mt-auto w-full object-cover object-bottom"
                />
              </div>
            </div>
          </div>

          {/* Verified details & message */}
          <div className="min-w-0 flex-1">
            <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-[1.05] text-rc-ink [font-stretch:118%]">
              Dr. Arockia Selvakumar Arockia Doss
            </h3>
            <p className="mt-3 text-lg text-rc-text">
              Professor, VIT Chennai · Faculty Coordinator, Robotics Club
            </p>
            <p className="mt-4 max-w-[44em] text-[15.5px] leading-relaxed text-rc-muted">
              PhD in Mechanical Engineering (robotic manipulator design), MIT
              Campus, Anna University, Chennai. Specialises in robotics and
              automation, and CAD/CAM/CAE.
            </p>

            {/* Verified academic metrics */}
            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-y border-rc-line py-5">
              {FACULTY_METRICS.map((m) => (
                <div key={m.label}>
                  <dt className="text-xs text-rc-muted">{m.label}</dt>
                  <dd className="mt-1 font-mono text-2xl font-bold text-rc-ink">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Verified faculty quote from /team */}
            <blockquote className="mt-6 border-l-2 border-rc-accent pl-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-rc-accent">
                A message from our faculty coordinator
              </p>
              <p
                className={`mt-2.5 max-w-[48em] text-[15.5px] leading-relaxed text-rc-text ${
                  quoteExpanded ? "" : "line-clamp-4 sm:line-clamp-none"
                }`}
              >
                “As the faculty coordinator of the Robotics Club, it is my
                privilege to introduce our dynamic and vibrant community. Our
                club is a hub of creativity, innovation, and collaborative
                learning. We provide a platform for students to explore their
                passion for robotics, expand their technical skills, and
                cultivate a problem-solving mindset. Through engaging workshops,
                exciting projects, and competitive events, we aim to inspire
                and empower our members to excel in the world of robotics. Our
                club fosters a supportive environment where students can
                network, share ideas, and work together to push the boundaries
                of technological advancement. With a dedicated team of mentors
                and enthusiastic members, we strive to create a transformative
                experience that prepares students for future challenges and
                opportunities in the field of robotics.”
              </p>
              <button
                type="button"
                onClick={() => setQuoteExpanded((prev) => !prev)}
                className="type-ui mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm text-rc-accent sm:hidden"
              >
                <span>{quoteExpanded ? "Show less" : "Read full message"}</span>
                {quoteExpanded ? (
                  <ChevronUp className="size-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="size-4" aria-hidden="true" />
                )}
              </button>
            </blockquote>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {FACULTY_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link text-[15px] font-semibold"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
