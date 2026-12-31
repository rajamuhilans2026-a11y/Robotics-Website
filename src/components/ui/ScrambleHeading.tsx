"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#";

interface ScrambleHeadingProps {
  text: string;
  id?: string;
  className?: string;
}

export function ScrambleHeading({ text, id, className }: ScrambleHeadingProps) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const rafId = requestAnimationFrame(() => {
        setDisplay(text);
      });
      return () => cancelAnimationFrame(rafId);
    }

    let frame = 0;
    const totalFrames = Math.max(18, text.length * 2);
    let rafId = 0;

    const tick = () => {
      frame += 1;
      const revealed = Math.floor((frame / totalFrames) * text.length);

      const next = text
        .split("")
        .map((char, i) => {
          if (char === " ") return " ";
          if (i < revealed) return char;
          return GLYPHS[(i + frame * 3) % GLYPHS.length];
        })
        .join("");

      setDisplay(next);

      if (frame < totalFrames) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [text]);

  return (
    <h1 id={id} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </h1>
  );
}
