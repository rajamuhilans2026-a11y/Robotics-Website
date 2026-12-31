"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const JUMP_ITEMS = [
  { id: "story", index: "01", label: "Story" },
  { id: "timeline", index: "02", label: "Timeline" },
  { id: "departments", index: "03", label: "Departments" },
  { id: "achievements", index: "04", label: "Achievements" },
  { id: "join", index: "05", label: "How to join" },
  { id: "faculty", index: "06", label: "Faculty" },
  { id: "contact-info", index: "07", label: "Contact" },
  { id: "find-us", index: "08", label: "Find us" },
  { id: "certificates", index: "09", label: "Certificates" },
];

export function SectionJumpRail() {
  const [activeId, setActiveId] = useState("story");

  useEffect(() => {
    const sections = JUMP_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Page sections"
      className="no-scrollbar mx-auto max-w-[80rem] overflow-x-auto border-y border-rc-line"
    >
      <ul className="flex min-w-max items-center gap-6 sm:gap-8">
        {JUMP_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id} className="relative">
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`group inline-flex min-h-12 items-center gap-2 whitespace-nowrap text-sm font-medium transition-colors ${
                  isActive
                    ? "text-rc-ink"
                    : "text-rc-muted hover:text-rc-ink"
                }`}
              >
                <span
                  className={`font-mono text-xs transition-colors ${
                    isActive
                      ? "text-rc-accent"
                      : "text-rc-muted/70 group-hover:text-rc-accent"
                  }`}
                >
                  {item.index}
                </span>
                <span>{item.label}</span>
              </a>
              {isActive && (
                <motion.span
                  layoutId="active-jump-underline"
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-rc-accent"
                />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
