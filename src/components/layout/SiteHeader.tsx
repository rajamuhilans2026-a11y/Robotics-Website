"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "https://rcvitc.in/", external: false },
  { label: "About", href: "/about", current: true },
  { label: "Team", href: "https://rcvitc.in/team", external: false },
  { label: "Events", href: "https://rcvitc.in/events", external: false },
  { label: "Contact", href: "#contact", external: false },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 48rem)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onChange);
    return () => {
      html.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-[background-color,border-color] duration-200 ${
        menuOpen
          ? "bg-rc-bg border-b border-rc-line/60"
          : scrolled
            ? "border-b border-rc-line/60 bg-rc-bg/85 backdrop-blur-md"
            : "border-b border-transparent"
      }`}
    >
      {!scrolled && !menuOpen && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-rc-bg/90 via-rc-bg/60 to-transparent"
        />
      )}

      <div className="site-gutter relative mx-auto flex max-w-[96rem] items-center justify-between gap-6 py-3">
        <a
          href="https://rcvitc.in/"
          className="inline-flex min-h-11 items-center gap-3 font-bold text-rc-muted transition-colors hover:text-rc-ink [font-stretch:112%]"
        >
          <Image
            src="/logo.png"
            alt=""
            width={34}
            height={34}
            priority
            className="size-[34px] object-contain"
          />
          <span>Robotics Club</span>
        </a>

        <nav aria-label="Main" className="-mr-2 hidden md:block">
          <ul className="flex items-center gap-2 text-[15px]">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                {item.href.startsWith("/") ? (
                  <Link
                    href={item.href}
                    aria-current={item.current ? "page" : undefined}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 font-medium text-rc-muted transition-colors hover:text-rc-ink aria-[current=page]:text-rc-ink"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 font-medium text-rc-muted transition-colors hover:text-rc-ink"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="-mr-2 inline-flex size-11 items-center justify-center text-rc-ink md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          {menuOpen ? (
            <X className="size-6" aria-hidden="true" />
          ) : (
            <Menu className="size-6" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="site-gutter fixed inset-x-0 top-[68px] bottom-0 z-20 flex flex-col justify-between bg-rc-bg pb-10 pt-8 md:hidden"
          >
            <ul className="flex flex-col border-t border-rc-line">
              {NAV_LINKS.map((item, idx) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="border-b border-rc-line"
                >
                  {item.href.startsWith("/") ? (
                    <Link
                      href={item.href}
                      aria-current={item.current ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-14 items-center justify-between text-[1.5rem] font-extrabold text-rc-muted transition-colors hover:text-rc-ink aria-[current=page]:text-rc-ink [font-stretch:118%]"
                    >
                      <span>{item.label}</span>
                      {item.current && (
                        <span className="font-mono text-xs uppercase tracking-widest text-rc-accent">
                          Current
                        </span>
                      )}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-14 items-center text-[1.5rem] font-extrabold text-rc-muted transition-colors hover:text-rc-ink [font-stretch:118%]"
                    >
                      {item.label}
                    </a>
                  )}
                </motion.li>
              ))}
            </ul>

            <p className="text-sm text-rc-muted">
              Robotics Club · VIT Chennai · contact@rcvitc.in
            </p>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
