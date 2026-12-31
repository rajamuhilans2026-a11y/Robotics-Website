"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { AchievementsPayload } from "@/types";
import { fetchAchievements } from "@/lib/api-client";
import { ApiEmptyState, ApiErrorBanner } from "@/components/ui/ApiStatusState";
import { BlueprintCrosshairs } from "@/components/ui/BlueprintCrosshairs";
import { SplitFlapCounter } from "@/components/ui/SplitFlapCounter";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";

interface AchievementsSectionProps {
  initialData: AchievementsPayload;
}

export function AchievementsSection({ initialData }: AchievementsSectionProps) {
  const [data, setData] = useState<AchievementsPayload>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const retry = useCallback(() => {
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const payload = await fetchAchievements(controller.signal);
        setData(payload);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load club achievements."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();
    return () => controller.abort();
  }, [reloadKey]);

  const hasContent =
    data.stats.length > 0 ||
    data.competitions.length > 0 ||
    data.partners.length > 0;

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-title"
      className="relative scroll-mt-20 border-y border-rc-line bg-rc-surface py-20 sm:py-24 lg:py-28"
    >
      <BlueprintCrosshairs />
      <div className="site-gutter">
        <div className="mx-auto max-w-[80rem]">
          <div>
            <Eyebrow>04 · Achievements & numbers</Eyebrow>
            <SectionHeading id="achievements-title" className="mt-3">
              Built across workshops, arenas & expos
            </SectionHeading>
          </div>

          {error && (
            <div className="mt-8">
              <ApiErrorBanner message={error} onRetry={retry} />
            </div>
          )}

          {!hasContent ? (
            <div className="mt-10">
              <ApiEmptyState
                title="No achievements data available"
                description="Club highlights could not be displayed right now. Please try again."
                actionLabel="Reload achievements"
                onAction={retry}
              />
            </div>
          ) : (
            <div
              aria-busy={loading}
              className={`transition-opacity duration-200 ${
                loading ? "opacity-75" : "opacity-100"
              }`}
            >
              {data.stats.length > 0 && (
                <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 lg:mt-16 lg:grid-cols-3">
                  {data.stats.map((stat) => (
                    <div key={stat.id} className="flex flex-col-reverse gap-3">
                      <dt>
                        <span className="block text-base font-medium text-rc-ink">
                          {stat.label}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-rc-muted">
                          {stat.detail}
                        </span>
                      </dt>
                      <dd>
                        <SplitFlapCounter
                          value={stat.value}
                          suffix={stat.suffix}
                          className="text-[clamp(2.5rem,5.8vw,4.75rem)] text-rc-ink"
                        />
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-16 grid gap-10 border-t border-rc-line pt-12 lg:grid-cols-12 lg:gap-0">
                <div className="lg:col-span-7 lg:pr-10">
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-rc-accent">
                    Competitions & events run
                  </h3>
                  {data.competitions.length > 0 ? (
                    <ul role="list" className="mt-4 flex flex-wrap gap-2">
                      {data.competitions.map((comp) => (
                        <li
                          key={comp}
                          className="rounded-full border border-rc-line bg-rc-bg/50 px-3 py-1.5 text-sm text-rc-text"
                        >
                          {comp}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-sm text-rc-muted">
                      Competition highlights are unavailable right now.
                    </p>
                  )}
                </div>

                <div className="border-t border-rc-line pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-rc-accent">
                    Industry collaborations
                  </h3>
                  {data.partners.length > 0 ? (
                    <ul role="list" className="mt-4 space-y-1">
                      {data.partners.map((partner) => (
                        <li key={partner.name}>
                          {partner.href ? (
                            <a
                              href={partner.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex min-h-11 items-center gap-3 text-lg font-extrabold text-rc-ink transition-colors hover:text-rc-accent [font-stretch:115%]"
                            >
                              {partner.logoUrl && (
                                <Image
                                  src={partner.logoUrl}
                                  alt=""
                                  width={24}
                                  height={24}
                                  className="size-6 rounded-sm bg-white/95 object-contain p-0.5"
                                />
                              )}
                              <span>{partner.name}</span>
                              <ArrowUpRight
                                className="size-4 text-rc-muted transition-colors group-hover:text-rc-accent"
                                aria-hidden="true"
                              />
                              <span className="sr-only">
                                {" "}
                                (opens in a new tab)
                              </span>
                            </a>
                          ) : (
                            <span className="inline-flex min-h-11 items-center text-lg font-extrabold text-rc-ink [font-stretch:115%]">
                              {partner.name}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-sm text-rc-muted">
                      Collaboration highlights are unavailable right now.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
