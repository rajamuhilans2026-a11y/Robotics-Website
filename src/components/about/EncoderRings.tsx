/**
 * Subtle monochrome concentric encoder / calibration rings rendered behind
 * the MeetTeamBanner right edge. Pure SVG + CSS keyframes (0 JS runtime),
 * disabled automatically under prefers-reduced-motion.
 */
const TICK_ANGLES = Array.from({ length: 24 }, (_, i) => i * 15);

export function EncoderRings() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-24 -right-24 hidden size-[420px] select-none opacity-45 md:block lg:-right-14 lg:size-[480px]"
    >
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="encoder-ring-slow size-full"
      >
        {/* Outer graduated ring */}
        <circle
          cx="200"
          cy="200"
          r="192"
          stroke="#bfc7ce"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <circle
          cx="200"
          cy="200"
          r="156"
          stroke="#bfc7ce"
          strokeOpacity="0.14"
          strokeWidth="1"
          strokeDasharray="3 7"
        />
        <circle
          cx="200"
          cy="200"
          r="116"
          stroke="#619ac3"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <circle
          cx="200"
          cy="200"
          r="74"
          stroke="#bfc7ce"
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Degree calibration ticks */}
        {TICK_ANGLES.map((angle) => {
          const major = angle % 45 === 0;
          const r1 = major ? 178 : 184;
          const r2 = 192;
          return (
            <line
              key={angle}
              x1="200"
              y1={200 - r1}
              x2="200"
              y2={200 - r2}
              stroke={major ? "#619ac3" : "#bfc7ce"}
              strokeOpacity={major ? "0.45" : "0.22"}
              strokeWidth="1"
              transform={`rotate(${angle} 200 200)`}
            />
          );
        })}

        {/* Inner reference crosshairs */}
        <line
          x1="200"
          y1="142"
          x2="200"
          y2="258"
          stroke="#bfc7ce"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        <line
          x1="142"
          y1="200"
          x2="258"
          y2="200"
          stroke="#bfc7ce"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
