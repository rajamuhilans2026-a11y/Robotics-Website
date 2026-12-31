/**
 * Zero-JS hairline `+` crosshair ticks pinned to the top divider edge of a
 * section, reinforcing the club's CAD / hardware blueprint aesthetic.
 */
export function BlueprintCrosshairs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden sm:block"
    >
      <svg
        width="11"
        height="11"
        viewBox="0 0 11 11"
        fill="none"
        className="absolute -top-[6px] left-[calc(7vw-5px)] text-rc-accent/80"
      >
        <path
          d="M5.5 0V11M0 5.5H11"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      <svg
        width="11"
        height="11"
        viewBox="0 0 11 11"
        fill="none"
        className="absolute -top-[6px] right-[calc(7vw-5px)] text-rc-accent/80"
      >
        <path
          d="M5.5 0V11M0 5.5H11"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
