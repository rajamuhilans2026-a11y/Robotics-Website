"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { TimelineEra } from "@/types";
import { fetchTimeline } from "@/lib/api-client";
import {
  ApiEmptyState,
  ApiErrorBanner,
  TimelineSkeleton,
} from "@/components/ui/ApiStatusState";
import { FilterPill } from "@/components/ui/FilterPill";
import { BlueprintCrosshairs } from "@/components/ui/BlueprintCrosshairs";
import { OfficialFieldPattern } from "@/components/ui/OfficialFieldPattern";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { TimelineRoverMarker } from "./TimelineRoverMarker";

interface TimelineSectionProps {
  initialEras: TimelineEra[];
}

export function TimelineSection({ initialEras }: TimelineSectionProps) {
  const [eras, setEras] = useState<TimelineEra[]>(initialEras);
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [activeStepIndex, setActiveStepIndex] = useState(1);
  const [reachedCount, setReachedCount] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 65%", "end 55%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const total = Math.max(1, eras.length);
    const idx = Math.min(total, Math.max(1, Math.ceil(latest * total)));
    setActiveStepIndex(idx);
    // Track how many year nodes the rover has passed (#5 ping ripple)
    const passed = eras.length === 0 ? 0 : Math.floor(latest * (eras.length + 0.35));
    setReachedCount((prev) => (prev === passed ? prev : passed));
  });

  const retry = useCallback(() => {
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchTimeline(activeFilter, controller.signal);
        setEras(data.eras);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load timeline milestones."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();
    return () => controller.abort();
  }, [activeFilter, reloadKey]);

  const filterOptions = [
    { id: "all", label: "All" },
    ...initialEras.map((era) => ({ id: era.id, label: era.year })),
  ];

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-title"
      className="site-gutter relative isolate scroll-mt-20 overflow-x-clip border-t border-rc-line py-20 sm:py-24 lg:py-28"
    >
      <OfficialFieldPattern variant="ambient-right" />
      <BlueprintCrosshairs />
      <div className="mx-auto max-w-[80rem]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>02 · Timeline</Eyebrow>
              <SectionHeading id="timeline-title" className="mt-3">
                Our journey so far
              </SectionHeading>
              <p className="mt-4 max-w-[30em] text-rc-muted">
                Selected milestones from our workshops, expos, and competitions
                over the years.
              </p>

              <div
                role="group"
                aria-label="Filter timeline by year"
                className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-1 lg:flex-wrap"
              >
                {filterOptions.map((opt) => (
                  <FilterPill
                    key={opt.id}
                    active={activeFilter === opt.id}
                    onClick={() => setActiveFilter(opt.id)}
                  >
                    {opt.label}
                  </FilterPill>
                ))}
              </div>

              <div className="mt-7 hidden border-t border-rc-line pt-5 lg:block">
                <div className="flex items-center justify-between font-mono text-xs text-rc-muted">
                  <span>SCROLL PROGRESS</span>
                  <span className="tabular-nums text-rc-accent">
                    {String(eras.length === 0 ? 0 : activeStepIndex).padStart(2, "0")}{" "}
                    / {String(eras.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-rc-surface">
                  <motion.div
                    className="h-full origin-left bg-rc-accent"
                    style={{ scaleX: smoothProgress }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <div ref={trackRef} className="relative pl-10 sm:pl-14">
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-[12px] w-[2px] bg-rc-line sm:left-[16px]"
              />
              <motion.div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-[12px] w-[2px] origin-top bg-rc-accent sm:left-[16px]"
                style={{ scaleY: smoothProgress }}
              />
              <div className="absolute top-0 bottom-0 left-[13px] sm:left-[17px]">
                <TimelineRoverMarker progress={smoothProgress} />
              </div>

              {error && (
                <div className="mb-6">
                  <ApiErrorBanner message={error} onRetry={retry} />
                </div>
              )}

              {loading && eras.length === 0 ? (
                <TimelineSkeleton />
              ) : eras.length === 0 ? (
                <ApiEmptyState
                  title="No milestones found"
                  description="No club milestones match the selected year."
                  actionLabel="Show all eras"
                  onAction={() => setActiveFilter("all")}
                />
              ) : (
                <ol
                  role="list"
                  aria-busy={loading}
                  className={`divide-y divide-rc-line transition-opacity duration-200 ${
                    loading ? "opacity-65" : "opacity-100"
                  }`}
                >
                  <AnimatePresence mode="popLayout">
                    {eras.map((era, idx) => {
                      const isReached = idx < reachedCount;
                      const dotTop =
                        idx === 0 && activeFilter !== "all"
                          ? "top-2"
                          : "top-12 sm:top-14";
                      return (
                      <motion.li
                        key={era.id}
                        layout="position"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.5,
                          delay: Math.min(idx * 0.05, 0.15),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`relative ${
                          idx === 0 && activeFilter !== "all"
                            ? "pb-12"
                            : "py-10 sm:py-12"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[33px] ${dotTop} size-3 rounded-full border-2 border-rc-accent transition-colors duration-300 sm:-left-[45px] ${
                            isReached ? "bg-rc-accent" : "bg-rc-bg"
                          }`}
                        >
                          {isReached && (
                            <span className="timeline-node-ping pointer-events-none absolute -inset-[2px] rounded-full border border-rc-accent" />
                          )}
                        </span>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`font-mono text-base font-bold tracking-wider transition-colors duration-300 ${
                                isReached ? "text-rc-ink" : "text-rc-accent"
                              }`}
                            >
                              {era.year}
                            </span>
                            <span
                              className="h-3.5 w-px bg-rc-line"
                              aria-hidden="true"
                            />
                            <span className="font-mono text-xs uppercase tracking-[0.14em] text-rc-muted">
                              {era.label}
                            </span>
                          </div>
                          <span className="rounded-full border border-rc-line px-3 py-1 font-mono text-xs text-rc-muted">
                            {era.countLabel}
                          </span>
                        </div>

                        <h3 className="mt-4 text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold leading-tight text-rc-ink [font-stretch:118%]">
                          {era.headline}
                        </h3>
                        <p className="mt-3 max-w-[46em] text-rc-text">
                          {era.summary}
                        </p>

                        <ul
                          role="list"
                          className="mt-6 grid gap-2 sm:grid-cols-2"
                        >
                          {era.highlights.map((ev) => (
                            <li key={ev.title}>
                              <a
                                href={ev.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex h-full items-start justify-between gap-3 border-b border-rc-line/60 py-3 pr-2 transition-colors hover:border-rc-accent"
                              >
                                <div>
                                  <span className="block text-[15px] font-semibold leading-snug text-rc-ink transition-colors group-hover:text-rc-accent">
                                    {ev.title}
                                  </span>
                                  {(ev.date || ev.note) && (
                                    <span className="mt-1 block text-xs text-rc-muted">
                                      {ev.date ?? ev.note}
                                    </span>
                                  )}
                                </div>
                                <ArrowUpRight
                                  className="mt-0.5 size-4 shrink-0 text-rc-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rc-accent"
                                  aria-hidden="true"
                                />
                              </a>
                            </li>
                          ))}
                        </ul>

                        <span className="sr-only">
                          Milestone {idx + 1} of {eras.length}
                        </span>
                      </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ol>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rc-line pt-6">
                <p className="text-sm text-rc-muted">
                  Want the complete list of workshops, expos and competitions?
                </p>
                <a
                  href="https://rcvitc.in/events"
                  className="text-link text-[15px] font-semibold"
                >
                  Browse full events archive
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
