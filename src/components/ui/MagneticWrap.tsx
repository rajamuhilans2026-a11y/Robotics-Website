"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

interface MagneticWrapProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Subtle desktop-only magnetic micro-pull (3-5px) toward the pointer with
 * spring snap-back. Automatically disabled on touchscreens and under
 * prefers-reduced-motion.
 */
export function MagneticWrap({
  children,
  strength = 0.14,
  className,
}: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReduced || e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    // Clamp max pull to ~5px for restrained mechanical feel
    const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));
    rawX.set(clamp(dx * strength, 5));
    rawY.set(clamp(dy * strength, 4));
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x, y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
