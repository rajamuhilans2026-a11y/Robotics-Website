"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { DepartmentItem } from "@/types";
import { InlineTextLink, SubHeading } from "@/components/ui/Typography";

interface NodePos {
  x: number;
  y: number;
  w: number;
  h: number;
  stage: string;
}

const NODE_POSITIONS: Record<string, NodePos> = {
  teaching: { x: 118, y: 120, w: 184, h: 72, stage: "FOUNDATION" },
  webdev: { x: 118, y: 280, w: 184, h: 72, stage: "DIGITAL" },
  projects: { x: 420, y: 200, w: 204, h: 86, stage: "CORE BUILD" },
  media: { x: 722, y: 80, w: 184, h: 72, stage: "IDENTITY" },
  operations: { x: 722, y: 200, w: 184, h: 72, stage: "EXECUTION" },
  marketing: { x: 722, y: 320, w: 184, h: 72, stage: "OUTREACH" },
};

const EDGES: Array<{ from: string; to: string; label: string }> = [];

function buildEdgePath(fromId: string, toId: string): string {
  const a = NODE_POSITIONS[fromId];
  const b = NODE_POSITIONS[toId];
  if (!a || !b) return "";

  if (Math.abs(a.x - b.x) < 10) {
    // Vertical connection within same column
    const y1 = a.y < b.y ? a.y + a.h / 2 : a.y - a.h / 2;
    const y2 = a.y < b.y ? b.y - b.h / 2 : b.y + b.h / 2;
    return `M ${a.x} ${y1} L ${b.x} ${y2}`;
  }

  // Horizontal smooth cubic curve between columns
  const x1 = a.x + a.w / 2;
  const x2 = b.x - b.w / 2;
  const midX = (x1 + x2) / 2;
  return `M ${x1} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${x2} ${b.y}`;
}

interface DepartmentSystemMapProps {
  departments: DepartmentItem[];
}

export function DepartmentSystemMap({ departments }: DepartmentSystemMapProps) {
  const defaultId =
    departments.find((d) => d.id === "projects")?.id ??
    departments[0]?.id ??
    "projects";
  const [selectedId, setSelectedId] = useState<string>(defaultId);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? selectedId;
  const activeDept =
    departments.find((d) => d.id === activeId) ?? departments[0];

  const connectedIds = new Set<string>();
  for (const edge of EDGES) {
    if (edge.from === activeId) connectedIds.add(edge.to);
    if (edge.to === activeId) connectedIds.add(edge.from);
  }

  if (!activeDept) return null;

  return (
    <div className="space-y-6">
      {/* Interactive SVG schematic (tablet/desktop) */}
      <div className="relative overflow-hidden rounded-2xl border border-[#bfc7ce29] bg-rc-surface p-4 sm:p-6">
        <div
          aria-hidden="true"
          className="field-poster pointer-events-none absolute inset-0 opacity-20"
        />

        <div className="relative z-10 mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-rc-muted">
          <span>Club divisions · Select a division to explore</span>
          {connectedIds.size > 0 && (
            <span className="text-rc-accent">
              {connectedIds.size} linked{" "}
              {connectedIds.size === 1 ? "division" : "divisions"}
            </span>
          )}
        </div>

        {/* Desktop & tablet schematic SVG */}
        <div className="relative z-10 hidden md:block">
          <svg
            viewBox="0 0 840 400"
            className="h-auto w-full"
            role="group"
            aria-label="Robotics Club department system diagram"
          >
            {/* Signal edges */}
            {EDGES.map((edge) => {
              const isActive =
                edge.from === activeId || edge.to === activeId;
              const d = buildEdgePath(edge.from, edge.to);
              return (
                <path
                  key={`${edge.from}-${edge.to}`}
                  d={d}
                  fill="none"
                  stroke={isActive ? "#619ac3" : "#bfc7ce"}
                  strokeOpacity={isActive ? 0.95 : 0.2}
                  strokeWidth={isActive ? 2 : 1.2}
                  strokeDasharray={isActive ? "6 6" : "3 5"}
                  className={
                    isActive
                      ? "signal-edge-active transition-[stroke,stroke-opacity] duration-200"
                      : "transition-[stroke,stroke-opacity] duration-200"
                  }
                />
              );
            })}

            {/* Division nodes */}
            {departments.map((dept) => {
              const pos = NODE_POSITIONS[dept.id];
              if (!pos) return null;
              const isActive = dept.id === activeId;
              const isLinked = connectedIds.has(dept.id);
              const shortName =
                dept.name.length > 20
                  ? dept.name.replace("Operations & Outreach", "Ops & Outreach").replace("Social Media & Marketing", "Social & Mktg")
                  : dept.name;

              return (
                <g
                  key={dept.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={selectedId === dept.id}
                  aria-expanded={selectedId === dept.id}
                  aria-controls="department-node-detail"
                  aria-label={`${dept.name}: ${dept.leadCount} ${dept.leadCount === 1 ? "lead" : "leads"}`}
                  onClick={() => setSelectedId(dept.id)}
                  onMouseEnter={() => setHoveredId(dept.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(dept.id)}
                  onBlur={() => setHoveredId(null)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(dept.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={pos.x - pos.w / 2}
                    y={pos.y - pos.h / 2}
                    width={pos.w}
                    height={pos.h}
                    rx="12"
                    fill={
                      isActive
                        ? "#162632"
                        : isLinked
                          ? "#14181c"
                          : "#0d0d0d"
                    }
                    stroke={
                      isActive
                        ? "#619ac3"
                        : isLinked
                          ? "#619ac388"
                          : "#bfc7ce47"
                    }
                    strokeWidth={isActive ? 2 : 1}
                    style={{ transition: "all 200ms cubic-bezier(0.22,1,0.36,1)" }}
                  />
                  {/* Terminal dot */}
                  <circle
                    cx={pos.x - pos.w / 2 + 16}
                    cy={pos.y - pos.h / 2 + 18}
                    r="3.2"
                    fill={isActive || isLinked ? "#619ac3" : "#bfc7ce66"}
                  />
                  <text
                    x={pos.x - pos.w / 2 + 26}
                    y={pos.y - pos.h / 2 + 21.5}
                    fill={isActive ? "#619ac3" : "#bfc7ce"}
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                    letterSpacing="1.4"
                  >
                    {dept.index} · {pos.stage}
                  </text>
                  <text
                    x={pos.x}
                    y={pos.y + 8}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize={dept.id === "projects" ? "17" : "14.5"}
                    fontWeight="800"
                    style={{ fontStretch: "115%" }}
                  >
                    {shortName}
                  </text>
                  <text
                    x={pos.x}
                    y={pos.y + 26}
                    textAnchor="middle"
                    fill="#bfc7ce"
                    fontSize="11"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {dept.leadCount}{" "}
                    {dept.leadCount === 1 ? "lead" : "leads"}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile tap-node grid (<768px) */}
        <div className="relative z-10 grid grid-cols-2 gap-2.5 md:hidden">
          {departments.map((dept) => {
            const isActive = dept.id === activeId;
            const isLinked = connectedIds.has(dept.id);
            return (
              <button
                key={dept.id}
                type="button"
                aria-pressed={selectedId === dept.id}
                aria-expanded={selectedId === dept.id}
                aria-controls="department-node-detail"
                onClick={() => setSelectedId(dept.id)}
                className={`min-h-14 cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-colors ${
                  isActive
                    ? "border-rc-accent bg-[#162632] text-rc-ink"
                    : isLinked
                      ? "border-rc-accent/50 bg-rc-bg/90 text-rc-text"
                      : "border-rc-line/60 bg-rc-bg/70 text-rc-muted"
                }`}
              >
                <span className="block font-mono text-[10px] tracking-wider text-rc-accent">
                  {dept.index} · {dept.leadCount}{" "}
                  {dept.leadCount === 1 ? "lead" : "leads"}
                </span>
                <span className="mt-0.5 block text-sm font-bold leading-snug text-rc-ink">
                  {dept.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live node detail inspector */}
      <AnimatePresence mode="wait">
        <motion.article
          key={activeDept.id}
          id="department-node-detail"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-6 rounded-2xl border border-rc-accent/35 bg-rc-surface p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-rc-accent">
              Division {activeDept.index}
            </p>
            <SubHeading className="mt-2">{activeDept.name}</SubHeading>
            <p className="mt-3 text-rc-text">{activeDept.tagline}</p>

            <p className="mt-4 font-mono text-xs text-rc-muted">
              {activeDept.leadCount}{" "}
              {activeDept.leadCount === 1 ? "lead" : "leads"}
            </p>

            {connectedIds.size > 0 && (
              <div className="mt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-rc-muted">
                  Connected divisions
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[...connectedIds].map((cid) => {
                    const target = departments.find((d) => d.id === cid);
                    if (!target) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => setSelectedId(cid)}
                        className="min-h-11 cursor-pointer rounded-full border border-rc-line px-3.5 text-xs font-medium text-rc-ink transition-colors hover:border-rc-accent hover:text-rc-accent"
                      >
                        {target.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-rc-line pt-5 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-rc-muted">
              Leadership roles
            </p>
            <p className="mt-3 text-[15px] text-rc-text">
              {activeDept.roles.join(" · ")}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-4 border-t border-rc-line/60 pt-4">
              <InlineTextLink href={activeDept.teamHref} className="text-sm">
                See division leads
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </InlineTextLink>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
