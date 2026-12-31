"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import type { DepartmentItem } from "@/types";
import { Button } from "@/components/ui/Button";
import { GlowCard } from "@/components/ui/GlowCard";
import { InlineTextLink, SubHeading } from "@/components/ui/Typography";

interface DepartmentCardProps {
  department: DepartmentItem;
  isOpen: boolean;
  onToggle: () => void;
}

export function DepartmentCard({
  department,
  isOpen,
  onToggle,
}: DepartmentCardProps) {
  const panelId = `dept-panel-${department.id}`;

  return (
    <GlowCard
      variant="member"
      open={isOpen}
      angle={department.cardAngle}
      className="flex h-full flex-col p-6 hover:-translate-y-0.5 sm:p-7"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs font-semibold tracking-[0.16em] text-rc-accent">
          {department.index}
        </span>
        <span className="font-mono text-xs text-rc-muted">
          {department.leadCount}{" "}
          {department.leadCount === 1 ? "lead" : "leads"}
        </span>
      </div>

      <SubHeading className="mt-4">{department.name}</SubHeading>
      <p className="mt-2.5 text-[15.5px] leading-relaxed text-rc-text">
        {department.tagline}
      </p>
      <div className="mt-5 pt-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="w-full justify-between"
        >
          <span>{isOpen ? "Hide division details" : "View division details"}</span>
          <motion.span
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex shrink-0"
            aria-hidden="true"
          >
            <Plus className="size-4 text-rc-accent" />
          </motion.span>
        </Button>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-label={`${department.name} division details`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-5 space-y-4 border-t border-rc-line/60 pt-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-rc-muted">
                  Leadership roles
                </p>
                <p className="mt-1.5 text-sm text-rc-muted">
                  {department.roles.join(" · ")}
                </p>
              </div>


              <InlineTextLink
                href={department.teamHref}
                className="pt-1 text-sm"
              >
                See division leads
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </InlineTextLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlowCard>
  );
}
