/**
 * Pure-CSS OpenCV / computer-vision corner brackets overlay for lab photos.
 * Zero JavaScript runtime. Place inside a `group relative overflow-hidden` frame.
 */
export function VisionBrackets() {
  const base =
    "pointer-events-none absolute z-10 size-4 border-rc-accent transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

  return (
    <div aria-hidden="true">
      <span
        className={`${base} top-2.5 left-2.5 border-t border-l opacity-35 -translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:translate-y-0 group-focus-within:opacity-100`}
      />
      <span
        className={`${base} top-2.5 right-2.5 border-t border-r opacity-35 translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:translate-y-0 group-focus-within:opacity-100`}
      />
      <span
        className={`${base} bottom-2.5 left-2.5 border-b border-l opacity-35 -translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:translate-y-0 group-focus-within:opacity-100`}
      />
      <span
        className={`${base} bottom-2.5 right-2.5 border-b border-r opacity-35 translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:translate-y-0 group-focus-within:opacity-100`}
      />
    </div>
  );
}
