"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Lightweight, non-intrusive robotics mascot that reflects scroll progress
 * with a crisp circular indicator and subtle tilt. Tapping/clicking returns
 * smoothly to the top of the page.
 */
export function ScrollRobotMascot() {
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  });

  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);
  const [direction, setDirection] = useState<"down" | "up">("down");

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setVisible(latest > 260);
    if (Math.abs(latest - prev) > 2) {
      setDirection(latest > prev ? "down" : "up");
    }
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setPercent(Math.round(latest * 100));
  });

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      setVisible(window.scrollY > 260);
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Gentle head tilt responding to scroll position
  const tilt = useTransform(smoothProgress, [0, 0.5, 1], [-5, 5, 0]);
  const circumference = 2 * Math.PI * 24;
  const strokeDashoffset = useTransform(
    smoothProgress,
    [0, 1],
    [circumference, 0]
  );

  function handleScrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 bottom-5 z-20 sm:right-6 sm:bottom-6"
        >
          <motion.button
            type="button"
            onClick={handleScrollTop}
            aria-label={`Scroll back to top (${percent}% read)`}
            title={`Back to top · ${percent}%`}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="group relative flex size-12 cursor-pointer items-center justify-center rounded-full bg-rc-bg/90 shadow-[0_10px_30px_-10px_#0d0d0de6] backdrop-blur-md transition-colors hover:bg-rc-bg sm:size-14"
          >
            {/* Circular scroll progress ring */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 size-full -rotate-90"
              viewBox="0 0 56 56"
            >
              <circle
                cx="28"
                cy="28"
                r="24"
                fill="none"
                stroke="#bfc7ce33"
                strokeWidth="2"
              />
              <motion.circle
                cx="28"
                cy="28"
                r="24"
                fill="none"
                stroke="#619AC3"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={circumference}
                style={{ strokeDashoffset }}
              />
            </svg>

            {/* Minimal geometric robot head */}
            <motion.svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              style={{ rotate: tilt }}
              className="relative z-10 text-rc-ink"
            >
              {/* Antenna */}
              <line
                x1="12"
                y1="3.5"
                x2="12"
                y2="7.5"
                stroke="#619AC3"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <motion.circle
                cx="12"
                cy="3"
                r="1.5"
                fill="#619AC3"
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Head frame */}
              <rect
                x="4.5"
                y="7.5"
                width="15"
                height="11"
                rx="3"
                stroke="currentColor"
                strokeWidth="1.7"
                fill="#0D0D0D"
              />
              {/* Side ears/bolts */}
              <line
                x1="2.5"
                y1="13"
                x2="4.5"
                y2="13"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <line
                x1="19.5"
                y1="13"
                x2="21.5"
                y2="13"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              {/* Eyes track scroll direction subtly */}
              <motion.circle
                cx="9.5"
                r="1.25"
                fill="#619AC3"
                animate={{ cy: direction === "down" ? 13.8 : 11.8 }}
                transition={{ duration: 0.2 }}
              />
              <motion.circle
                cx="14.5"
                r="1.25"
                fill="#619AC3"
                animate={{ cy: direction === "down" ? 13.8 : 11.8 }}
                transition={{ duration: 0.2 }}
              />
            </motion.svg>

            {/* Subtle hover tooltip on desktop */}
            <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-md border border-rc-line/60 bg-rc-bg/95 px-2.5 py-1 font-mono text-[11px] text-rc-muted opacity-0 transition-opacity duration-150 group-hover:opacity-100 sm:block">
              TOP ↑ {percent}%
            </span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
