"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface FilterPillProps {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}

export function FilterPill({ active, onClick, children }: FilterPillProps) {
  return (
    <motion.button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      className="type-ui inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded-full border border-rc-line px-4 text-rc-muted transition-colors hover:border-rc-muted hover:text-rc-ink aria-pressed:border-rc-accent aria-pressed:bg-rc-accent aria-pressed:text-rc-bg"
    >
      {children}
    </motion.button>
  );
}
