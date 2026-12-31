"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface TimelineRoverMarkerProps {
  progress: MotionValue<number>;
}

export function TimelineRoverMarker({ progress }: TimelineRoverMarkerProps) {
  const top = useTransform(progress, (v) => `${Math.max(0, Math.min(1, v)) * 100}%`);
  const wheelRotate = useTransform(progress, [0, 1], [0, 720]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ top }}
    >
      <div className="flex size-8 items-center justify-center rounded-full border border-rc-accent bg-rc-bg shadow-[0_0_14px_#619ac366]">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-rc-ink"
        >
          <line
            x1="12"
            y1="3"
            x2="12"
            y2="7"
            stroke="#619AC3"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="3" r="1.5" fill="#619AC3" />
          <rect
            x="5"
            y="7"
            width="14"
            height="9"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="#0D0D0D"
          />
          <circle cx="9.5" cy="11.5" r="1.2" fill="#619AC3" />
          <circle cx="14.5" cy="11.5" r="1.2" fill="#619AC3" />
          <motion.g style={{ rotate: wheelRotate, transformOrigin: "8px 18.5px" }}>
            <circle
              cx="8"
              cy="18.5"
              r="2.2"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <line
              x1="8"
              y1="16.8"
              x2="8"
              y2="20.2"
              stroke="#619AC3"
              strokeWidth="1.2"
            />
          </motion.g>
          <motion.g style={{ rotate: wheelRotate, transformOrigin: "16px 18.5px" }}>
            <circle
              cx="16"
              cy="18.5"
              r="2.2"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <line
              x1="16"
              y1="16.8"
              x2="16"
              y2="20.2"
              stroke="#619AC3"
              strokeWidth="1.2"
            />
          </motion.g>
        </svg>
      </div>
    </motion.div>
  );
}
