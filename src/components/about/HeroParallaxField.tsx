"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * Subtle pointer-driven parallax drift on the existing .field-poster dot-matrix
 * background in the Hero. Active only on desktop mouse pointers and disabled
 * automatically when prefers-reduced-motion is enabled.
 */
export function HeroParallaxField() {
  const prefersReduced = useReducedMotion();
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);

  const x = useSpring(targetX, { stiffness: 90, damping: 24, mass: 0.6 });
  const y = useSpring(targetY, { stiffness: 90, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (prefersReduced) {
      targetX.set(0);
      targetY.set(0);
      return;
    }

    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX.set(nx * -22);
      targetY.set(ny * -14);
    };

    const handleLeave = () => {
      targetX.set(0);
      targetY.set(0);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [prefersReduced, targetX, targetY]);

  return (
    <div
      aria-hidden="true"
      className="field-host-fade pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        style={{ x, y }}
        className="field-poster field-hero-mask field-hero-pulse absolute -inset-6 mix-blend-lighten will-change-transform"
      />
      <div className="field-scanline-layer absolute inset-0 hidden sm:block" />
      <div className="field-spotlight-scrim absolute inset-0" />
    </div>
  );
}
