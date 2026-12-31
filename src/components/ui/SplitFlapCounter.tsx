"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";

interface SplitFlapCounterProps {
  value: number;
  suffix?: string;
  className?: string;
}

export function SplitFlapCounter({
  value,
  suffix = "",
  className = "",
}: SplitFlapCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState(0);
  const [flipKey, setFlipKey] = useState(0);
  const [hasSettled, setHasSettled] = useState(false);

  useEffect(() => {
    if (!isInView) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const rafId = requestAnimationFrame(() => {
        setDisplay(value);
        setHasSettled(true);
      });
      return () => cancelAnimationFrame(rafId);
    }

    const controls = animate(0, value, {
      duration: 1.05,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
      onComplete: () => setHasSettled(true),
    });

    return () => controls.stop();
  }, [isInView, value]);

  function triggerFlip() {
    if (!hasSettled) return;
    setFlipKey((k) => k + 1);
  }

  return (
    <span
      ref={ref}
      onPointerEnter={triggerFlip}
      onClick={triggerFlip}
      style={{ perspective: "280px" }}
      className={`split-flap cursor-default select-none ${className}`}
    >
      <motion.span
        key={flipKey}
        initial={flipKey > 0 ? { rotateX: -72, opacity: 0.55 } : false}
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        style={{ display: "inline-block", transformOrigin: "50% 60%" }}
      >
        {display}
      </motion.span>
      {suffix && <span className="text-rc-accent">{suffix}</span>}
    </span>
  );
}
