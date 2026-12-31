"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, Network } from "lucide-react";
import type { DepartmentItem } from "@/types";
import { fetchDepartments } from "@/lib/api-client";
import {
  ApiEmptyState,
  ApiErrorBanner,
  CardGridSkeleton,
} from "@/components/ui/ApiStatusState";
import { BlueprintCrosshairs } from "@/components/ui/BlueprintCrosshairs";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { DepartmentCard } from "./DepartmentCard";
import { DepartmentSystemMap } from "./DepartmentSystemMap";

interface DepartmentsSectionProps {
  initialDepartments: DepartmentItem[];
}

export function DepartmentsSection({
  initialDepartments,
}: DepartmentsSectionProps) {
  const [departments, setDepartments] =
    useState<DepartmentItem[]>(initialDepartments);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [viewMode, setViewMode] = useState<"grid" | "map">("map");
  const [openId, setOpenId] = useState<string | null>(
    initialDepartments[0]?.id ?? null
  );

  const retry = useCallback(() => {
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchDepartments(controller.signal);
        setDepartments(data.departments);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load club departments."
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

  return (
    <section
      id="departments"
      aria-labelledby="departments-title"
      className="site-gutter relative scroll-mt-20 border-t border-rc-line py-20 sm:py-24 lg:py-28"
    >
      <BlueprintCrosshairs />
      <div className="mx-auto max-w-[80rem]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>03 · Departments</Eyebrow>
            <SectionHeading id="departments-title" className="mt-3">
              How the club is organized
            </SectionHeading>
          </div>
          <div className="space-y-3 lg:text-right">
            {/* Sleek Grid | System Map view toggle */}
            <div
              role="group"
              aria-label="Departments display mode"
              className="inline-flex rounded-full border border-rc-line bg-rc-surface p-1"
            >
              {(
                [
                  { id: "map", label: "System Map", Icon: Network },
                  { id: "grid", label: "Cards", Icon: LayoutGrid },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = viewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setViewMode(id)}
                    className={`type-ui relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm transition-colors ${
                      active
                        ? "text-rc-bg"
                        : "text-rc-muted hover:text-rc-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="dept-view-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-rc-accent"
                        aria-hidden="true"
                      />
                    )}
                    <Icon className="relative z-10 size-4" aria-hidden="true" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

          </div>
        </div>

        {error && (
          <div className="mt-8">
            <ApiErrorBanner message={error} onRetry={retry} />
          </div>
        )}

        <div className="mt-10 lg:mt-12" aria-busy={loading}>
          {loading && departments.length === 0 ? (
            <CardGridSkeleton count={6} />
          ) : departments.length === 0 ? (
            <ApiEmptyState
              title="No departments available"
              description="Division details could not be displayed right now. Please try again."
              actionLabel="Reload departments"
              onAction={retry}
            />
          ) : (
            <AnimatePresence mode="wait">
              {viewMode === "map" ? (
                <motion.div
                  key="system-map"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <DepartmentSystemMap departments={departments} />
                </motion.div>
              ) : (
                <motion.div
                  key="card-grid"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className={`grid items-start gap-5 transition-opacity duration-200 sm:grid-cols-2 lg:grid-cols-3 ${
                    loading ? "opacity-70" : "opacity-100"
                  }`}
                >
                  {departments.map((dept) => (
                    <DepartmentCard
                      key={dept.id}
                      department={dept}
                      isOpen={openId === dept.id}
                      onToggle={() =>
                        setOpenId((prev) => (prev === dept.id ? null : dept.id))
                      }
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
